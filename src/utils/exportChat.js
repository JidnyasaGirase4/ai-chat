import { APP_NAME, APP_TIME_ZONE } from './constants';

const slugify = (value) => {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
};

const formatDateTime = (isoString, locale) => {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: APP_TIME_ZONE,
  }).format(new Date(isoString));
};

const formatMessageBlock = (message, labels, locale) => {
  const sender =
    message.role === 'assistant'
      ? APP_NAME
      : message.role === 'user'
        ? labels.userLabel
        : 'System';

  const lines = [`[${sender}] ${formatDateTime(message.timestamp, locale)}`];

  if (message.content) {
    lines.push(message.content);
  }

  if (message.attachments?.length) {
    lines.push(labels.attachmentsLabel);
    message.attachments.forEach((attachment) => {
      lines.push(`- ${attachment.name} (${attachment.type || 'file'})`);
    });
  }

  return lines.join('\n');
};

export const exportSession = (session, { locale, labels }) => {
  const transcript = [
    `${APP_NAME} Chat Export`,
    `Title: ${session.title}`,
    `Created: ${formatDateTime(session.createdAt, locale)}`,
    `Updated: ${formatDateTime(session.updatedAt, locale)}`,
    '',
    ...session.messages
      .filter((message) => message.id !== 'welcome')
      .map((message) => formatMessageBlock(message, labels, locale)),
  ].join('\n\n');

  const blob = new Blob([transcript], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${slugify(session.title || 'chat') || 'chat'}-export.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

