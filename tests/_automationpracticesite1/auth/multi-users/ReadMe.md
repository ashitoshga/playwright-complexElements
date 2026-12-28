storageState is a single point-in-time snapshot of one session.
Multiple user sessions, separate files per user
pre-requisite:
In playwright.config.ts file include the path of the authentication_multi_users.setup to be run before every test
    
1. Generate one file per user in authentication_multi_users.setup using storageState()
1.1 create a new folder 'auth' to store all the user.json files

2. Create a fixture per user(standard_userpage, problem_userpage) and give reference path user.json files

3. In the spec.ts file directly call user specific fixture

4. For one-off or seldom-used accounts, skip storage state entirely and just log in fresh inside the fixture — no file, no setup step needed, at the cost of paying the login flow's time on every run:

# Note:
Never commit authentication state files into Git repositories.
Add this to .gitignore:
playwright/.auth/
tests/.auth/

Because these files may contain:
session cookies
authentication tokens
user session data
Committing them creates security risks.


# Recommended structure for multi-user auth:
tests/
├── .auth/
│   ├── admin.json
│   ├── office-manager.json
│   └── property-manager.json
├── auth/
│   ├── admin.setup.ts
│   ├── office-manager.setup.ts
│   └── property-manager.setup.ts
│
├── fixtures/
│
├── specs/
│   ├── admin/
│   ├── office-manager/
│   └── property-manager/
│
├── pages/
│   ├── common/
│   ├── admin/
│   ├── office-manager/
│   └── property-manager/

# — API-Based Authentication
Once teams mature their framework architecture further, many move away from UI login completely.
Instead of:
Open Login Page → Fill Form → Click Login
authenticate directly through APIs.

# Example:
const response = await request.post('/api/login', {
  data: {
    email: 'admin@test.com',
    password: 'password',
  },
});