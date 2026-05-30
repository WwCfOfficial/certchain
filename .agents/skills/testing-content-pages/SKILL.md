---
name: testing-content-pages
description: Test the CertChain content pages feature end-to-end. Use when verifying content page CRUD, accordion UI, file uploads, or sidebar navigation.
---

# Testing Content Pages

## Prerequisites
- Node.js and npm installed
- Dev dependencies installed (`npm install`)

## Starting the Dev Server
```bash
cd /home/ubuntu/repos/certchain
npx next dev -p 3000
```
Verify with `curl -s -o /dev/null -w '%{http_code}' http://localhost:3000` — should return 200.

## Key Routes
| Route | Purpose |
|---|---|
| `/content` | Content pages listing (empty state or page cards) |
| `/content/create` | Create a new content page |
| `/content/[id]` | View a content page with accordion sections |
| `/content/[id]/edit` | Edit or delete a content page |

## Test Flow
1. **Empty state**: Navigate to `/content`, verify "No pages yet" message and "Create Your First Page" button
2. **Create page**: Fill title, description, add 2+ sections with body text, upload a file, click "Create Page"
3. **View page**: Verify title, description, file attachment card, accordion sections render with correct expand/collapse state
4. **Accordion toggle**: Click section headers to expand/collapse, verify body text appears/disappears
5. **Sidebar**: Verify sidebar shows page title with section/file counts and active state highlight
6. **Edit page**: Click Edit, change title, click Save Changes, verify updated title on page viewer
7. **Content listing**: Navigate to `/content`, verify page card shows updated title, section count, file count, date
8. **Navbar**: Verify "Content" link in navbar navigates to `/content`

## File Upload Testing
File uploads go through `/api/pages/upload` (POST with multipart FormData). The hidden file input can be triggered programmatically in the browser console:
```javascript
const fileInput = document.querySelector('input[type="file"]');
const blob = new Blob(['test content'], { type: 'text/plain' });
const file = new File([blob], 'test.txt', { type: 'text/plain' });
const dt = new DataTransfer();
dt.items.add(file);
fileInput.files = dt.files;
fileInput.dispatchEvent(new Event('change', { bubbles: true }));
```
Uploaded files are saved to `public/uploads/` with UUID filenames.

## API Endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/pages` | List all pages |
| POST | `/api/pages` | Create a page |
| GET | `/api/pages/[id]` | Get single page |
| PUT | `/api/pages/[id]` | Update a page |
| DELETE | `/api/pages/[id]` | Delete a page |
| POST | `/api/pages/upload` | Upload files |

## Known Issues
- Storage is in-memory (Map-based) — data resets on server restart
- No server-side file type validation on upload endpoint (Devin Review flagged as potential XSS)
- Accordion colors cycle through: cyan, blue, purple, green, amber

## Devin Secrets Needed
None — this feature runs entirely locally without external services.
