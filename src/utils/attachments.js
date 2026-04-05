import { generateId, truncateText } from './helpers';

const MAX_ATTACHMENT_SIZE = 5 * 1024 * 1024;
const TEXT_FILE_EXTENSIONS = [
  '.txt',
  '.md',
  '.json',
  '.js',
  '.jsx',
  '.ts',
  '.tsx',
  '.html',
  '.css',
  '.csv',
  '.xml',
];

const IMAGE_KIND = 'image';
const TEXT_KIND = 'text';
const FILE_KIND = 'file';

const formatFileSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const readFileAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error(file.name));
    reader.readAsDataURL(file);
  });

const isTextFile = (file) => {
  const normalizedName = file.name.toLowerCase();
  return (
    file.type.startsWith('text/') ||
    file.type === 'application/json' ||
    TEXT_FILE_EXTENSIONS.some((extension) => normalizedName.endsWith(extension))
  );
};

export const prepareAttachments = async (files, t) => {
  const prepared = [];

  for (const file of Array.from(files)) {
    if (file.size > MAX_ATTACHMENT_SIZE) {
      throw new Error(t('errors.attachmentTooLarge', { name: file.name }));
    }

    try {
      if (file.type.startsWith('image/')) {
        const previewUrl = await readFileAsDataUrl(file);
        prepared.push({
          id: generateId(),
          name: file.name,
          size: file.size,
          type: file.type,
          kind: IMAGE_KIND,
          previewUrl,
        });
        continue;
      }

      if (isTextFile(file)) {
        const rawText = await file.text();
        prepared.push({
          id: generateId(),
          name: file.name,
          size: file.size,
          type: file.type || 'text/plain',
          kind: TEXT_KIND,
          excerpt: rawText.slice(0, 1500),
        });
        continue;
      }

      prepared.push({
        id: generateId(),
        name: file.name,
        size: file.size,
        type: file.type || 'application/octet-stream',
        kind: FILE_KIND,
      });
    } catch {
      throw new Error(t('errors.attachmentReadFailed', { name: file.name }));
    }
  }

  return prepared;
};

export const hasMessageContent = (content, attachments = []) => {
  return Boolean(content.trim() || attachments.length > 0);
};

export const buildPromptContent = (content, attachments = []) => {
  const trimmed = content.trim();

  if (!attachments.length) {
    return trimmed;
  }

  const attachmentContext = attachments
    .map((attachment, index) => {
      const header = `Attachment ${index + 1}: ${attachment.name} (${formatFileSize(attachment.size)})`;

      if (attachment.kind === TEXT_KIND && attachment.excerpt) {
        return `${header}\n${attachment.excerpt}`;
      }

      return `${header}\nType: ${attachment.type}`;
    })
    .join('\n\n');

  return [trimmed, `Attached files:\n${attachmentContext}`].filter(Boolean).join('\n\n');
};

export const getAttachmentBadge = (attachment) => {
  if (attachment.kind === IMAGE_KIND) return 'Image';
  if (attachment.kind === TEXT_KIND) return 'Text';
  return 'File';
};

export const getAttachmentMeta = (attachment) => {
  return `${getAttachmentBadge(attachment)} • ${formatFileSize(attachment.size)}`;
};

export const getAttachmentExportText = (attachment) => {
  const summary = `- ${attachment.name} (${getAttachmentMeta(attachment)})`;
  if (attachment.kind === TEXT_KIND && attachment.excerpt) {
    return `${summary}\n  ${truncateText(attachment.excerpt.replace(/\s+/g, ' '), 240)}`;
  }
  return summary;
};

