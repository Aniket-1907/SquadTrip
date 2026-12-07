# Squad Trip Planner — setup

This version stores everyone's responses in one Google Sheet. It does **not** send email notifications.

## Setup (about 5–10 minutes)

1. Create a new Google Sheet. Name it `Squad Trip Responses`.
2. In that sheet, choose **Extensions → Apps Script**.
3. Replace the contents of `Code.gs` with the supplied `Code.gs` file.
4. Click **+** next to Files, choose **HTML**, name it exactly `Index`, and paste the supplied `Index.html`.
5. Save the project.
6. In the Apps Script editor, select `setup` from the function dropdown and click **Run**. Approve the requested Google permissions. This creates the `Trip Responses` tab and its headers.
7. Click **Deploy → New deployment**. Select **Web app**.
8. Set **Execute as: Me**. Set **Who has access: Anyone** (or the broadest option appropriate for your group).
9. Click **Deploy**, authorize if asked, and copy the Web app URL.
10. Share that URL with Sparsh, Kshitiz, Rahul, Takshu and Diya.

## How responses work

- Each friend selects their name and enters an email address.
- The Apps Script checks the shared sheet before saving. A second submission using the same email is rejected, including from another device/browser.
- Responses are appended to the `Trip Responses` sheet.
- No emails are sent.
- To get one CSV: open the response sheet, select **File → Download → Comma Separated Values (.csv)**.

## Important

- The one-response rule is enforced by email address, not by name. Someone using a different email can submit again.
- Anyone with the deployed form link can access the form. The name dropdown is not an authentication system.
- Keep the spreadsheet private. Do not share edit access to the response sheet with the whole group unless you intend to.
- The form and Apps Script are yours to deploy and manage. The HTML alone cannot collect responses centrally; the Apps Script deployment is required.
