# DCompiler Academy - Welcome Email for Salesforce Marketing Cloud

Two files in this folder:

- `welcome-email.html` — full HTML version (table-based, inline styles, Outlook VML button, mobile-responsive, dark-mode hints)
- `welcome-email.txt` — plain-text version

Both files include AMPscript blocks for personalization and SFMC system tokens for the CAN-SPAM-compliant footer.

---

## How to use it in SFMC

### 1. Create the email in Email Studio
1. Go to **Email Studio → Content Builder → Create → Email Message → HTML Email**.
2. Name it `DCA - Welcome - v1`, choose your sender profile and send classification.
3. In the HTML editor, click **Source** and paste the contents of `welcome-email.html`.
4. Click the **Plain Text** tab, **disable** "Auto-generate plain text", and paste the contents of `welcome-email.txt`.
5. Set the **Subject Line** to: `Welcome to DCompiler Academy, %%FirstName%%!`
   (or, with AMPscript guard: `Welcome to DCompiler Academy%%[ IF NOT EMPTY(AttributeValue("FirstName")) THEN ]%%, %%FirstName%%%%[ ENDIF ]%%!`)
6. Set the **Preheader** to: `Your DCompiler Academy account is ready. Let's start learning.`
7. Save.

### 2. Required data extension fields
At minimum your sendable Data Extension should have:
- `EmailAddress` (Subscriber Key)
- `FirstName` (used by the email)

### 3. Tokens used (already in the template)
| Token | Purpose |
|---|---|
| `%%=v(@firstName)=%%` | First name with "there" fallback |
| `%%=RedirectTo(@dashboardUrl)=%%` | Trackable click-through to dashboard |
| `%%view_email_url%%` | View in browser |
| `%%profile_center_url%%` | Subscriber preferences |
| `%%unsub_center_url%%` | One-click unsubscribe |
| `%%Member_Addr%%`, `%%Member_City%%`, `%%Member_State%%`, `%%Member_PostalCode%%`, `%%Member_Country%%` | Physical address (set in **Setup → Account Settings → Information**) |
| `%%=Format(Now(), "yyyy")=%%` | Current year for copyright |

### 4. Update before sending
- Change `@dashboardUrl` (top of HTML and text files) to your real production URL once Vercel is live.
- Confirm the **From** name and address are configured under your sender profile.
- Make sure your business address is filled in under **Setup → Account Settings**, otherwise the `%%Member_*%%` tokens render blank.

### 5. Sending
- **Triggered Send** (recommended for welcome emails): create a Triggered Send Definition that fires when a new student signs up — call it from your app via the `/messaging/v1/messageDefinitionSends/{key}/send` REST endpoint.
- **One-time Send**: use Email Studio's **Send Flow** against your sendable DE.

### 6. Test before launch
- Use **Send Preview & Test** with sample subscribers to validate `%%FirstName%%`.
- Run it through **Litmus** or **Email on Acid** if you have access — the layout is tested for Outlook 2016+, Apple Mail, Gmail (web/iOS/Android), and Outlook.com.
