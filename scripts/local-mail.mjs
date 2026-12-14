import { SMTPServer } from 'smtp-server';
import { mkdir, writeFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';

await mkdir('data/private/mailbox', { recursive: true });
const server = new SMTPServer({
  authOptional: true,
  disabledCommands: ['AUTH', 'STARTTLS'],
  hideSTARTTLS: true,
  logger: false,
  size: 100_000,
  onData(stream, session, done) {
    const chunks = [];
    stream.on('data', chunk => chunks.push(chunk));
    stream.on('error', done);
    stream.on('end', () => {
      writeFile(`data/private/mailbox/${randomUUID()}.eml`, Buffer.concat(chunks), { mode: 0o600 }).then(() => { console.log('Captured one local development email.'); done(); }, done);
    });
  },
});
server.listen(2526, '127.0.0.1', () => console.log('Local-only SMTP capture is ready on 127.0.0.1:2526. Messages stay in ignored data/private/mailbox.'));
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.close(() => process.exit(0)));
