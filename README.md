# My Workspace

A personal workspace app with notes, tasks, reminders, and projects. Notes use Markdown with `[[linked notes]]`, similar to Obsidian. Tasks have priorities, due dates, and Today, Upcoming, and Inbox views, similar to Todoist.

## Features

- **Notes:** Markdown editor with live preview, `[[Note title]]` links that create missing notes, and a "Linked from" list for backlinks
- **Tasks:** priorities (P1 to P4), projects, and due dates
- **Views:** Today, Upcoming, Inbox, and custom projects
- **Reminders:** an alert when a task's due time passes
- **Themes:** follows your system light or dark setting

## Getting started

You need [Node.js](https://nodejs.org/) (a current LTS release) and npm.

```bash
git clone https://github.com/JATINYADAV-LEAN/my-app.git
cd my-app
npm install
npm run dev
```

Open the address shown in the terminal, usually `http://localhost:5173`.

## Build for production

```bash
npm run build
npm run preview
```

## Where your data is stored

Everything is saved in your browser's `localStorage`. Nothing is sent to a server, and data stays on the device and browser where you created it. Clearing site data erases it.

## Known limitations

- **Reminders only fire while the app is open** in a browser tab. Browsers don't allow a web page to notify you once it's closed.
- Reminders check every 30 seconds, so an alert can be up to 30 seconds late.
- Data is not synced between devices yet.

## Roadmap

- Export notes as Markdown files
- Sync between devices
- Search across notes and tasks

## Contributing

Issues and pull requests are welcome. Please open an issue first to discuss larger changes.

## License

MIT. See [LICENSE](LICENSE).
