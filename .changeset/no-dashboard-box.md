---
'@otwdesign/plugin-mailer': minor
---

The dashboard's Email box is gone: on a screen that isn't its own, Mailer is its menu and nothing
else.

The box ("Last 7 days: N sent, N failed") added 1.1 KB to the dashboard, ran a query each time it
was opened, and loaded all of Mailer's screens for it (1 MB of the server's memory). The same
numbers are on **Mailer › Reports**, and failed emails on **Mailer › Email Log**; alerts still
tell you when one fails.

Measured on sites built from npm with OTW CMS 1.11, once without the plugin and once with it:
site pages and the sign-in pages are byte for byte the same, and every admin screen, the dashboard
included, carries Mailer's menu, 1.4 KB (0.25 KB compressed). Before, the dashboard carried 2.5 KB
and took 0.4 ms longer.

A test now keeps the plugin's two entries from importing more than the SDK, its migrations and
its own small files, and the browser tests check that the admin's other screens ask nothing of it.
