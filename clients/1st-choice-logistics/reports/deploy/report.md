# Deploy report: 1st-choice-logistics

Live (Vercel): https://1st-choice-logistics.vercel.app
Staging: https://1st-choice-logistics-staging.vercel.app
Project: 1st-choice-logistics. Domain: www.1stchoicelogistics.us (added to the project, verified).

Done (agent): project, lead store, env vars, staging deploy and smoke, security (staging), client approval, production deploy (production-deploy.json), smoke (smoke.json), security-live (security-production.md), custom-domain (custom-domain.json), deployed-mark.

Open:
- dns (operator): at GoDaddy, replace the www A/AAAA/CNAME records with CNAME www -> 955fce9a42c11436.vercel-dns-016.com. Card on the Go live tab.
- domain-live (agent): runs after dns; checks the domain answers and runs the security check on it.
