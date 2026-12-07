# Restaurant Management System

An application that manages restaurant orders and table assignments.
It is designed for waiters and kitchen staff to easily track the preparation status of dishes.

## Data model

| 

| **Field** | **Type** | **Notes** | 
| Dish Name | text | required, max 100 chars | 
| Served Status | boolean | toggled from the list, default false (active) | 
| Dish Type | fixed values | Main Course, Dessert, Beverage | 
| Table | relation | e.g., Table 3, Table 7 | 
| Waiter | relation | the owner of the item (from week 11) | 

## Sample data used across all stages:

1. Pizza Margherita, active, Main Course

2. Tiramisu, done, Dessert

3. Mint Lemonade, active, Beverage

## AI usage

| **Tool** | **Used for** | 
| Gemini | Brainstorming the data model and generating the README.md template | 

Details per stage:

* Stage 1: Used Gemini to map the required 5 fields to a restaurant context and format the initial README file. See the `ai-log/` folder.

## How to run

Open `index.html` in a browser. No build step, no server.

## Status

* \[ \] Stage 1: static mockup

* \[ \] Stage 2: data logic in JavaScript

**Stage 1 Checklist:**

## Status

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S1-R1 | README: description, fields, sample data, how to run | [README.md](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/README.md) | read |
| S1-R2 | AI usage section | [README.md](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/README.md) | read |
| S1-R3 | AI log for stage 1 | [ai-log/etapa-01.md](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/ai-log/etapa-01.md) | read |
| S1-R4 | header, form (text + select), 3 cards with own data | [index.html#L10-L62](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/ff3e12ad95918962810eef5b6ed113c8cc657432/index.html#L10-L62) | open the page |
| S1-R5 | finished card looks different | [style.css#L129-L135](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/ff3e12ad95918962810eef5b6ed113c8cc657432/style.css#L129-L135) | look at the card |
| S1-R6 | 2 columns on desktop, 1 under 700px | [style.css#L149-L153](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/ff3e12ad95918962810eef5b6ed113c8cc657432/style.css#L149-L153) | resize < 700px |
| S1-R7 | visible focus, readable dark theme | [style.css#L16-L24](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/ff3e12ad95918962810eef5b6ed113c8cc657432/style.css#L16-L24) | Tab; dark mode |
| S1-R8 | commit "Stage 1" pushed | [ff3e12a](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/commit/ff3e12ad95918962810eef5b6ed113c8cc657432) | commit history |

## Stage 2: Data logic
Plain JavaScript, no DOM. comenzi.js holds the array and the functions that read and change it. Results are printed in the browser console (F12).

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [ ] Stage 3: Vite and React project



| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S2-R1 | JS file linked, logs on page load | [index.html](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/index.html) | open page, F12 |
| S2-R2 | 3+ items with id, name, state, tag | [comenzi.js#L2-L6](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/989ec8c185bd91f8f1551fdb52801e822b2c054c/comenzi.js#L2-L6) | read |
| S2-R3 | list, count, search, add, toggle, delete | [comenzi.js#L10-L60](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/989ec8c185bd91f8f1551fdb52801e822b2c054c/comenzi.js#L10-L60) | console output |
| S2-R4 | add rejects empty name and invalid tag | [comenzi.js#L30-L42](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/989ec8c185bd91f8f1551fdb52801e822b2c054c/comenzi.js#L30-L42) | last 2 console lines |
| S2-R5 | original array unchanged after add | [comenzi.js#L74-L77](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/989ec8c185bd91f8f1551fdb52801e822b2c054c/comenzi.js#L74-L77) | console line |
| S2-R6 | README Stage 2 section + AI log | [README.md](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/README.md), [ai-log/etapa-02.md](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/ai-log/etapa-02.md) | read |
| S2-R7 | commit "Stage 2" pushed | [989ec8c](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/commit/989ec8c185bd91f8f1551fdb52801e822b2c054c) | commit history |



## Stage 3: Vite and React project
The app now lives in frontend/, built with Vite. The data from stage 2 moved into the main component; the list is still printed raw.

## How to run
cd frontend
npm install
npm run dev
Then open the address printed in the terminal (http://localhost:5173).

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project


| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S3-R1 | npm run dev starts without errors | [package.json](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/frontend/package.json) | npm install, npm run dev |
| S3-R2 | app name and counter computed from data | [App.jsx#L8-L18](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/6c4c4720566e54b1aee5537a6d595b02c2e6fa29/frontend/src/App.jsx#L8-L18) | edit data, save |
| S3-R3 | data from README, not from the example | [App.jsx#L1-L5](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/6c4c4720566e54b1aee5537a6d595b02c2e6fa29/frontend/src/App.jsx#L1-L5) | compare with README |
| S3-R4 | stage 1 styles reused | [App.css](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/frontend/src/App.css) | look at the page |
| S3-R5 | node_modules ignored, build passes | [.gitignore](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/frontend/.gitignore) | npm run build |
| S3-R6 | README Stage 3 section + AI log | [README.md](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/README.md), [ai-log/etapa-03.md](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/ai-log/etapa-03.md) | read |
| S3-R7 | commit "Stage 3" pushed | [6c4c472](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/commit/6c4c4720566e54b1aee5537a6d595b02c2e6fa29) | commit history |

## Stage 4: components
The list is rendered from the data, through two components:
- ComandaList receives the whole array and renders one card per item.
- ComandaCard receives a single item through props and displays it.

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [ ] Stage 5: local state and events


| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S4-R1 | 2+ components in src/components/ | [frontend/src/components/](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/tree/main/frontend/src/components) | open folder |
| S4-R2 | card receives data through props | [ComandaCard.jsx#L7](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/057eee9c8eecb3095ba7a0c804d10d72f61930f0/frontend/src/components/ComandaCard.jsx#L7) | read |
| S4-R3 | map + key={id}, no console warnings | [ComandaList.jsx#L11-L15](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/057eee9c8eecb3095ba7a0c804d10d72f61930f0/frontend/src/components/ComandaList.jsx#L11-L15) | F12, Console |
| S4-R4 | message for empty list | [ComandaList.jsx#L4-L7](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/057eee9c8eecb3095ba7a0c804d10d72f61930f0/frontend/src/components/ComandaList.jsx#L4-L7) | set array to [] |
| S4-R5 | state changes the card look | [ComandaCard.jsx#L8-L9](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/057eee9c8eecb3095ba7a0c804d10d72f61930f0/frontend/src/components/ComandaCard.jsx#L8-L9) | toggle a done flag |
| S4-R6 | README Stage 4 section + AI log | [README.md](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/README.md), [ai-log/etapa-04.md](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/ai-log/etapa-04.md) | read |
| S4-R7 | commit "Stage 4" pushed | [057eee9](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/commit/057eee9c8eecb3095ba7a0c804d10d72f61930f0) | commit history |


## Stage 5: local state and events
The list lives in React state. Checking and deleting work from the page, and the counters in the header follow automatically. A button in the header switches between light and dark mode. Changes are lost on refresh, which is what stage 6 and stage 10 fix.

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [ ] Stage 6: loading data from a mock API


| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S5-R1 | list kept in useState, in App | [App.jsx#L14-L15](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/a1b9c32c222e5d38c6f3dea6892e833d0eabf67c/frontend/src/App.jsx#L14-L15) | read |
| S5-R2 | toggling changes state and card look | [App.jsx#L18-L22](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/a1b9c32c222e5d38c6f3dea6892e833d0eabf67c/frontend/src/App.jsx#L18-L22), [ComandaCard.jsx#L14-L18](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/a1b9c32c222e5d38c6f3dea6892e833d0eabf67c/frontend/src/components/ComandaCard.jsx#L14-L18) | click a checkbox |
| S5-R3 | delete removes the item | [App.jsx#L24-L26](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/a1b9c32c222e5d38c6f3dea6892e833d0eabf67c/frontend/src/App.jsx#L24-L26), [ComandaCard.jsx#L26-L30](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/a1b9c32c222e5d38c6f3dea6892e833d0eabf67c/frontend/src/components/ComandaCard.jsx#L26-L30) | click Delete |
| S5-R4 | header counter derived, not in state | [App.jsx#L34](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/a1b9c32c222e5d38c6f3dea6892e833d0eabf67c/frontend/src/App.jsx#L34) | toggle, watch header |
| S5-R5 | immutable updates (no push, splice, assignment) | [App.jsx#L18-L26](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/a1b9c32c222e5d38c6f3dea6892e833d0eabf67c/frontend/src/App.jsx#L18-L26) | read |
| S5-R6 | light/dark toggle: state + data-theme on html | [App.jsx#L28-L32](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/a1b9c32c222e5d38c6f3dea6892e833d0eabf67c/frontend/src/App.jsx#L28-L32), [App.css#L22-L43](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/a1b9c32c222e5d38c6f3dea6892e833d0eabf67c/frontend/src/App.css#L22-L43) | click the button, both system themes |
| S5-R7 | no console warnings; README + AI log | [README.md](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/README.md), [ai-log/etapa-05.md](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/ai-log/etapa-05.md) | F12, Console |
| S5-R8 | commit "Stage 5" pushed | [a1b9c32](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/commit/a1b9c32c222e5d38c6f3dea6892e833d0eabf67c) | commit history |it "Stage 5" pushed | [a1b9c32](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/commit/a1b9c32c222e5d38c6f3dea6892e833d0eabf67c) | commit history |


## Stage 6: data from a mock API
The list is served by json-server from db.json. The app fetches it on load and shows a loading state and an error state.
npm run api # terminal 1, http://localhost:3001
npm run dev # terminal 2, http://localhost:5173

## Status
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [ ] Stage 7: form and validation


| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S6-R1 | npm run api starts, route shows JSON | [package.json#L8](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/bf29835c030a9d40263cb13633d6e2c09b988608/frontend/package.json#L8), [db.json](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/bf29835c030a9d40263cb13633d6e2c09b988608/frontend/db.json) | open localhost:3001/comenzi |
| S6-R2 | data no longer in React code | [App.jsx#L10](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/bf29835c030a9d40263cb13633d6e2c09b988608/frontend/src/App.jsx#L10) | read |
| S6-R3 | loading message while waiting | [App.jsx#L11](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/bf29835c030a9d40263cb13633d6e2c09b988608/frontend/src/App.jsx#L11), [App.jsx#L62](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/bf29835c030a9d40263cb13633d6e2c09b988608/frontend/src/App.jsx#L62) | --delay 4000 |
| S6-R4 | error message when API is down | [App.jsx#L63-L67](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/bf29835c030a9d40263cb13633d6e2c09b988608/frontend/src/App.jsx#L63-L67) | stop npm run api, refresh |
| S6-R5 | fetch only in api.js, URL from env | [api.js#L1-L9](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/bf29835c030a9d40263cb13633d6e2c09b988608/frontend/src/api.js#L1-L9), [.env.example](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/bf29835c030a9d40263cb13633d6e2c09b988608/frontend/.env.example) | search for fetch |
| S6-R6 | README Stage 6 section + AI log | [README.md](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/README.md), [ai-log/etapa-06.md](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/ai-log/etapa-06.md) | read |
| S6-R7 | commit "Stage 6" pushed | [bf29835](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/commit/bf29835c030a9d40263cb13633d6e2c09b988608) | commit history |


## Stage 7: form and validation
Items can be added from the page. The form is controlled and validated,
and every change (add, toggle, delete) goes to the API before it shows up
in the list.

## Status
[x] Stage 6: data from a mock API
[x] Stage 7: form and validation
[ ] Stage 8: routing and detail page

	| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S7-R1 | controlled form: value + onChange on every field | [ComandaForm.jsx](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/285a4f31a0fe8ca62db9042d6825e443730aabb8/frontend/src/components/ComandaForm.jsx#L52-L73) | read |
| S7-R2 | empty title shows an error, nothing is sent | [ComandaForm.jsx (valideaza)](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/285a4f31a0fe8ca62db9042d6825e443730aabb8/frontend/src/components/ComandaForm.jsx#L17-L22) | submit empty, watch Network |
| S7-R3 | added item shows in the list and survives refresh | [App.jsx](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/285a4f31a0fe8ca62db9042d6825e443730aabb8/frontend/src/App.jsx#L1-L117), [api.js](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/285a4f31a0fe8ca62db9042d6825e443730aabb8/frontend/src/api.js#L23-L25) | add, refresh |
| S7-R4 | toggle and delete survive refresh | [App.jsx](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/285a4f31a0fe8ca62db9042d6825e443730aabb8/frontend/src/App.jsx#L1-L117) | toggle/delete, refresh |
| S7-R5 | button disabled while sending, form cleared only on success | [ComandaForm.jsx (submit)](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/285a4f31a0fe8ca62db9042d6825e443730aabb8/frontend/src/components/ComandaForm.jsx#L81-L83) | -delay 3000; stop API and submit |
| S7-R6 | tw.json and the data-testid attributes from table 7.3 | [tw.json](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/285a4f31a0fe8ca62db9042d6825e443730aabb8/tw.json#L1-L6), [ComandaCard.jsx](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/285a4f31a0fe8ca62db9042d6825e443730aabb8/frontend/src/components/ComandaCard.jsx#L12-L37) | querySelectorAll in the console |
| S7-R7 | README Stage 7 section + AI log | [README.md](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/README.md), [ai-log/etapa-07.md](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/ai-log/etapa-07.md) | read |
| S7-R8 | commit "Stage 7" pushed | [285a4f3](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/commit/285a4f31a0fe8ca62db9042d6825e443730aabb8) | commit history |


## Stage 8: routing and detail page
Three pages behind React Router: the main list (`/`), a detail page at `/comenzi/:id`, and an about page, plus a 404 page for unknown URLs. Component styles moved to CSS Modules. Added UX improvements: live search filter, card slide-in animations, and a custom neon scrollbar.

## Status
[x] Stage 7: form and validation
[x] Stage 8: routing and detail page
[ ] Stage 9: own backend with Express

## Checklist Etapa 8

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S8-R1 | header navigation changes page without reload | [App.jsx](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/0d1f19c3ba5ca91338912d547aa0e2d6b38143cf/frontend/src/App.jsx), [Layout.jsx](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/0d1f19c3ba5ca91338912d547aa0e2d6b38143cf/frontend/src/components/Layout.jsx) | click links, watch Network |
| S8-R2 | click on an item opens its detail page | [ComandaCard.jsx](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/0d1f19c3ba5ca91338912d547aa0e2d6b38143cf/frontend/src/components/ComandaCard.jsx), [ComandaDetaliuPage.jsx](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/0d1f19c3ba5ca91338912d547aa0e2d6b38143cf/frontend/src/pages/ComandaDetaliuPage.jsx) | click a title |
| S8-R3 | refresh on the detail URL works; missing id shows an error | [ComandaDetaliuPage.jsx](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/0d1f19c3ba5ca91338912d547aa0e2d6b38143cf/frontend/src/pages/ComandaDetaliuPage.jsx) | refresh /comenzi/1, open /comenzi/999 |
| S8-R4 | unknown URL shows the app 404 page | [App.jsx (path="*")](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/0d1f19c3ba5ca91338912d547aa0e2d6b38143cf/frontend/src/App.jsx), [NotFoundPage.jsx](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/0d1f19c3ba5ca91338912d547aa0e2d6b38143cf/frontend/src/pages/NotFoundPage.jsx) | open /ceva |
| S8-R5 | each component has its .module.css; index.css only shared styles | [components/](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/tree/0d1f19c3ba5ca91338912d547aa0e2d6b38143cf/frontend/src/components), [pages/](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/tree/0d1f19c3ba5ca91338912d547aa0e2d6b38143cf/frontend/src/pages), [index.css](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/0d1f19c3ba5ca91338912d547aa0e2d6b38143cf/frontend/src/index.css) | read |
| S8-R6 | data-testid attributes from tables 7.3 and 8.2; detail route /<resource>/:id | [Layout.jsx](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/0d1f19c3ba5ca91338912d547aa0e2d6b38143cf/frontend/src/components/Layout.jsx), [ComandaDetaliuPage.jsx](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/0d1f19c3ba5ca91338912d547aa0e2d6b38143cf/frontend/src/pages/ComandaDetaliuPage.jsx), [NotFoundPage.jsx](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/0d1f19c3ba5ca91338912d547aa0e2d6b38143cf/frontend/src/pages/NotFoundPage.jsx) | querySelector in the console |
| S8-R7 | README Stage 8 section + AI log | [README.md](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/README.md), [ai-log/etapa-08.md](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/ai-log/etapa-08.md) | read |
| S8-R8 | commit "Stage 8" pushed | [0d1f19c](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/commit/0d1f19c3ba5ca91338912d547aa0e2d6b38143cf) | commit history |cd frontend


## Stage 9: own backend
json-server is gone. The API is an Express server in `backend/`, with REST routes, server side validation and CORS. Data is still kept in memory and resets on restart.

## How to run
```bash
cd backend && npm install && npm run dev    # terminal 1, port 3001
cd frontend && npm install && npm run dev   # terminal 2, port 5173

## Checklist Etapa 9

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S9-R1 | npm run dev in backend/ starts the API on 3001 | [backend/package.json](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/6bee433a03961c942f7fcb0000266f7b632cad7b/backend/package.json), [server.js](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/6bee433a03961c942f7fcb0000266f7b632cad7b/backend/src/server.js) | run it, open /health |
| S9-R2 | all five routes answer with the right codes | [routes/comenzi.js](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/6bee433a03961c942f7fcb0000266f7b632cad7b/backend/src/routes/comenzi.js) | curl commands from README |
| S9-R3 | invalid data returns 400 with a clear message | [validation.js](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/6bee433a03961c942f7fcb0000266f7b632cad7b/backend/src/validation.js) | POST with empty title |
| S9-R4 | React app works with json-server removed | [frontend/package.json](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/6bee433a03961c942f7fcb0000266f7b632cad7b/frontend/package.json), [api.js](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/6bee433a03961c942f7fcb0000266f7b632cad7b/frontend/src/api.js) | stop everything but backend |
| S9-R5 | no CORS errors in the browser console | [app.js (cors)](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/6bee433a03961c942f7fcb0000266f7b632cad7b/backend/src/app.js) | open console |
| S9-R6 | README Stage 9 section + AI log | [README.md](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/README.md), [ai-log/etapa-09.md](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/ai-log/etapa-09.md) | read |
| S9-R7 | commit "Stage 9" pushed | [6bee433](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/commit/6bee433a03961c942f7fcb0000266f7b632cad7b) | commit history |

## Stage 10: MariaDB and full CRUD
MariaDB runs in Docker. Data lives in three tables, with foreign keys, parameterized queries and a JOIN that brings the category name with every order. Editing is done on the detail page.

## How to run
```bash
cp .env.example .env
cp backend/.env.example backend/.env
docker compose up -d                        # pornește baza MariaDB
cd backend && npm install && npm run dev    # terminal 1, port 3001
cd frontend && npm install && npm run dev   # terminal 2, port 5173
Status
[x] Stage 9: own backend with Express
[x] Stage 10: MariaDB and full CRUD
[ ] Stage 11: authentication with JWT


## Checklist Etapa 10

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S10-R1 | three tables with primary and foreign keys | [database/schema.sql](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/15b591ad0a7db8387285339c808856a1dd8faff6/database/schema.sql#L13-L41) | read |
| S10-R2 | data survives server and container restart | [docker-compose.yml](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/15b591ad0a7db8387285339c808856a1dd8faff6/docker-compose.yml#L14) | restart, refresh |
| S10-R3 | list shows the category name via JOIN | [routes/comenzi.js](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/15b591ad0a7db8387285339c808856a1dd8faff6/backend/src/routes/comenzi.js#L9-L14) | open the list |
| S10-R4 | add, edit, toggle, delete from the UI | [ComandaDetaliuPage.jsx](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/15b591ad0a7db8387285339c808856a1dd8faff6/frontend/src/pages/ComandaDetaliuPage.jsx#L112-L119) | try each |
| S10-R5 | no SQL built from client values | [routes/comenzi.js](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/15b591ad0a7db8387285339c808856a1dd8faff6/backend/src/routes/comenzi.js#L72-L75) | search for ${ in queries |
| S10-R6 | .env not on GitHub, app user is not root | [.gitignore](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/15b591ad0a7db8387285339c808856a1dd8faff6/.gitignore#L2), [backend/.env.example](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/15b591ad0a7db8387285339c808856a1dd8faff6/backend/.env.example#L5) | repo file list |
| S10-R7 | compose up starts the DB, down -v resets it | [docker-compose.yml](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/15b591ad0a7db8387285339c808856a1dd8faff6/docker-compose.yml#L1-L24) | run both |
| S10-R8 | README Stage 10 section + AI log | [README.md](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/README.md), [ai-log/etapa-10.md](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/ai-log/etapa-10.md) | read |
| S10-R9 | commit "Stage 10" pushed | [15b591a](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/commit/15b591ad0a7db8387285339c808856a1dd8faff6) | commit history |

## Stage 11: authentication
Register and login with hashed passwords and JWT. Every order belongs to a user, and the user id always comes from the token, never from the request body. Demo accounts: ana@byteandbite.local and bogdan@byteandbite.local, password parola123.

## How to run
```bash
cp .env.example .env
cp backend/.env.example backend/.env
docker compose up -d                        # pornește baza MariaDB
cd backend && npm install && npm run dev    # terminal 1, port 3001
cd frontend && npm install && npm run dev   # terminal 2, port 5173
Status
[x] Stage 10: MariaDB and full CRUD
[x] Stage 11: authentication with JWT
[ ] Stage 12: Docker Compose

## Checklist Etapa 11

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S11-R1 | register creates an account; password stored only as a bcrypt hash | [routes/auth.js](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/98dc9f468685f341dddab94cdd421c765016b496/backend/src/routes/auth.js#L26-L51) | SELECT parola_hash FROM users |
| S11-R2 | wrong login returns 401 with a message that does not say what was wrong | [routes/auth.js](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/98dc9f468685f341dddab94cdd421c765016b496/backend/src/routes/auth.js#L54-L71) | wrong password, unknown email |
| S11-R3 | protected route returns 401 without token | [app.js](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/98dc9f468685f341dddab94cdd421c765016b496/backend/src/app.js#L18), [middleware/auth.js](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/98dc9f468685f341dddab94cdd421c765016b496/backend/src/middleware/auth.js#L3-L19) | curl without header |
| S11-R4 | two users see different lists | [routes/comenzi.js](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/98dc9f468685f341dddab94cdd421c765016b496/backend/src/routes/comenzi.js#L42-L48) | log in as Ana, then Bogdan |
| S11-R5 | another user's item gives 404 on read, update and delete | [routes/comenzi.js](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/98dc9f468685f341dddab94cdd421c765016b496/backend/src/routes/comenzi.js#L29-L38) | curl with Ana's token on Bogdan's id |
| S11-R6 | user_id comes only from req.user.id | [routes/comenzi.js](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/98dc9f468685f341dddab94cdd421c765016b496/backend/src/routes/comenzi.js) | search for DEMO_USER_ID, req.body.user_id |
| S11-R7 | refresh keeps the session, logout closes it | [LoginPage.jsx](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/98dc9f468685f341dddab94cdd421c765016b496/frontend/src/pages/LoginPage.jsx#L1-L70), [AuthContext.jsx](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/98dc9f468685f341dddab94cdd421c765016b496/frontend/src/auth/AuthContext.jsx#L16-L24) | refresh, then Ieșire |
| S11-R8 | README Stage 11 section + AI log | [README.md](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/README.md), [ai-log/etapa-11.md](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/blob/main/ai-log/etapa-11.md) | read |
| S11-R9 | commit "Stage 11" pushed | [98dc9f4](https://github.com/VladGabor77/Sistem-de-gestiune-al-unui-restaurant/commit/98dc9f468685f341dddab94cdd421c765016b496) | commit history |