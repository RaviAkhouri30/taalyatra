# Sequence Diagrams

## 1. Loading view data (every feature)

```mermaid
sequenceDiagram
  autonumber
  participant C as Component
  participant BC as BaseComponent
  participant VM as ViewModel
  participant S as FeatureService
  participant EH as HttpsErrorHandler
  participant P as IHttpBackend (FirebaseBackendService)
  participant FB as Firestore (Lite, REST)

  C->>BC: ngOnInit()
  BC->>VM: init().pipe(takeUntilDestroyed).subscribe()
  VM->>S: attachViewDataHandler<IDto>()
  S->>EH: handleHttpsError(backend.get(url))
  EH->>EH: loader.show()
  EH->>P: get<T>(url)
  Note over P: first request: import('./firestore-gateway') once (lazy SDK chunk)
  P->>FB: defer(() => getDoc(ref)) · collection: getDocs(orderBy('order'))
  FB-->>P: snapshot (unwrap { _items }, strip order)
  P-->>EH: HttpResponse<T> (200 · 404 · Firebase code → 403/503/…, never throws)
  EH->>EH: status check · timeout · loader.hide()
  EH-->>S: HttpResponse<T>
  S-->>VM: body as T
  VM->>VM: map to Model → setData(model)
  Note over C,VM: data signal changes → OnPush view re-renders
```

## 2. Admin sign-in (Firebase Auth, 1.4.0)

```mermaid
sequenceDiagram
  autonumber
  participant C as SignInComponent
  participant VM as SignInViewModel
  participant A as IAuthService (FirebaseAuthService)
  participant G as AuthGateway (lazy chunk)
  participant FA as Firebase Auth
  participant R as Router + adminGuard

  C->>VM: submit() (ngSubmit)
  VM->>VM: markAllAsTouched · filter(valid)
  Note right of VM: exhaustMap: one request at a time
  VM->>A: signIn(email, password)
  A->>G: first use: import('./auth-gateway')
  G->>FA: defer(signInWithEmailAndPassword)
  alt success
    FA-->>VM: IAuthUser
    VM->>R: navigateByUrl('/admin') → uid === adminUid ? home : sign out + ?reason=not-admin
  else failure
    FA-->>A: FirebaseError(code)
    A-->>VM: AuthError(kind) → one generic message, password cleared
  end
```

## 3. Proposal request (EmailJS + Firestore)

```mermaid
sequenceDiagram
  autonumber
  participant PF as ProposalFormComponent
  participant VM as HomeContactViewModel
  participant E as IEmailService
  participant PS as ProposalsService
  participant EH as HttpsErrorHandler
  participant P as IHttpBackend

  PF->>VM: submit() (via submitted output)
  VM->>VM: markAllAsTouched · filter(valid, incl. max lengths)
  Note right of VM: exhaustMap ignores clicks while a request is in flight
  VM->>VM: status = sending
  par email
    VM->>E: send(message) → true · error → logged, false
  and stored copy
    VM->>PS: create(value)
    PS->>EH: handleCommand(backend.post('proposals', value))
    EH->>P: post → addDoc {…value, createdAt: serverTimestamp()}
    P-->>EH: 201 · non-2xx → logged, rethrown
    EH-->>PS: ok / error
    PS-->>VM: true / false
  end
  VM->>VM: forkJoin → any true ? sent (form reset) : failed
```

## 4. Media delivery and upload (Cloudinary, 1.7.0)

Delivery, on every page ([ADR-0017](adr/0017-upload-function-and-media.md)):

```mermaid
sequenceDiagram
  autonumber
  participant C as Component
  participant IMG as NgOptimizedImage
  participant L as mediaImageUrl (IMAGE_LOADER)
  participant CDN as Cloudinary CDN

  C->>IMG: ngSrc = image.src
  IMG->>L: src and width
  alt a local path or full URL
    L-->>IMG: unchanged
  else an uploaded image, with or without a crop
    L-->>IMG: /image/upload/[crop/]f_auto,q_auto,w_{n}/v…/id
    IMG->>CDN: GET
    CDN-->>IMG: optimised image
  end
```

Upload, in the admin area only:

```mermaid
sequenceDiagram
  autonumber
  actor O as Owner
  participant VM as MediaUploadViewModel
  participant M as CloudinaryMediaService
  participant P as ImagePreparer
  participant FN as /api/media/sign
  participant CDN as Cloudinary
  participant LIB as MediaLibraryService

  O->>VM: chooses photos
  VM->>VM: checks type and 15 MB limit
  VM->>M: upload(file), three at a time
  M->>P: shrink to 2400 px, drop metadata
  Note over P: a file it can't decode, like HEIC in Chrome, goes as it is
  M->>FN: POST with x-firebase-token
  FN->>FN: verify the token, sub is the admin
  FN-->>M: signed settings (the API secret stays server-side)
  M->>CDN: POST the file and signed settings
  CDN->>CDN: a_exif, resize, fl_force_strip
  CDN-->>M: progress, then id, size, format
  M-->>VM: progress events, then the stored file
  VM->>LIB: register, writes media/{id}
  VM-->>O: shows it, ready to use
```

## 5. Chat assistant question

```mermaid
sequenceDiagram
  autonumber
  participant P as AssistantPanelComponent
  participant VM as HomeAssistantViewModel
  participant M as AssistantModel
  participant O as OverlayStateService

  P->>VM: toggle() (launcher)
  VM->>O: setPanelOpen(true) (promo badge steps aside)
  P->>VM: ask("Group size?")
  VM->>VM: append visitor message · pending + 1 (typing indicator)
  Note right of VM: mergeMap: each question gets its own reply
  VM->>VM: timer(800 ms)
  VM->>M: reply(question)
  M-->>VM: first rule whose keyword matches, else fallback
  VM->>VM: append bot message · pending − 1
  P->>VM: Escape → close()
  VM->>O: setPanelOpen(false)
```

## 6. From a home teaser to an inner page (shared data read once)

```mermaid
sequenceDiagram
  autonumber
  participant HV as HomeVideosViewModel
  participant VS as VideosService (cacheLatest)
  participant P as IHttpBackend
  participant VP as VideosPageViewModel
  HV->>VS: getVideos()
  VS->>P: get('videos'), first subscriber only
  P-->>VS: videos
  VS-->>HV: replay
  Note over HV,VP: visitor follows "View all videos"
  VP->>VS: getVideos()
  VS-->>VP: replayed, no request
  VP->>P: get('pages/videos') (the `pages` collection, read whole once)
  VP->>VP: combineLatest → one render · chip click → computed filter, no I/O
```

## 7. Edit, autosave and preview (1.6.0)

```mermaid
sequenceDiagram
  autonumber
  actor O as Owner
  participant VM as EditorPageViewModel
  participant D as DraftService
  participant S as IDocumentStore
  participant F as Preview frame (?preview)
  participant X as DraftOverlayBackend
  O->>VM: types in a field
  Note right of VM: debounceTime(800) · concatMap(save) keeps saves in order
  VM->>D: save(path, whole document)
  D->>S: commit([set drafts/{id}])
  S-->>VM: saved → status "Saved in your draft"
  VM->>F: load /?preview=1&v=n#section
  F->>X: read home/hero
  X->>X: Auth session ✓ → readAll(drafts) once
  X-->>F: the draft, else the live document
```

## 8. Publish and go back (1.6.0, 0016)

```mermaid
sequenceDiagram
  autonumber
  actor O as Owner
  participant P as PublishPageViewModel
  participant R as PublishReport
  participant PS as PublishService
  participant S as IDocumentStore
  O->>P: open Review & publish
  P->>R: check(drafts, schemas, now)
  R-->>P: errors (block) · warnings
  O->>P: Publish changes → Yes, publish
  Note right of P: exhaustMap ignores repeat clicks
  PS->>S: read live versions · readAll(publishes)
  PS->>S: commit([set live…, set publishes/{id} with before, delete drafts…, trim history to 20])
  S-->>P: done → toast, reload, recount drafts
  O->>P: Go back to before this publish → (Download a backup first) → Go back
  Note right of PS: 0016 V3: the chosen publish and every later one.<br/>Each document takes its "before" from the earliest of them
  PS->>S: commit([set drafts from the combined before])
```

## 8a. Backups and the safety copy (0016)

```mermaid
sequenceDiagram
  autonumber
  actor O as Owner
  participant V as BackupPanelViewModel
  participant B as BackupService
  participant D as DraftService
  participant S as IDocumentStore
  participant F as IFileService
  participant L as DeviceStoreService
  O->>V: Download a backup (or after a publish, or before going back)
  V->>B: make()
  B->>D: live(every ContentPath)
  B->>S: readAll(media)
  B->>F: download(taal-yatra-backup-YYYY-MM-DD.json)
  B->>L: keep the latest copy (if it fits, about 4 MB)
  B->>S: commit([set adminState/backups { lastAt }])
  B-->>V: made$ → every card shows the new date
  O->>V: Restore from a file / this browser's copy
  V->>F: read(file)
  V->>V: checkBackup: JSON · site · format · known paths only (else: say why, change nothing)
  O->>V: Yes, restore it
  V->>B: restore(backup)
  B->>D: saveAll(content → drafts)
  B->>S: commit([library entries that still exist])
  V-->>O: Review & publish lists the changes, and nothing is live until Publish
  Note over O,L: Safety copy (V2): each change is kept in DeviceStoreService at once and dropped once its draft saves.<br/>Opening a tab whose copy differs from what loaded offers "Restore them" (saveAll → reload) or "Throw them away".
```

## 9. Publish a collection (1.7.0)

The gallery, team, shows and videos are drafted as one document, and stored as numbered documents.

```mermaid
sequenceDiagram
  autonumber
  participant VM as PublishPageViewModel
  participant PS as PublishService
  participant D as DraftService
  participant E as expandCollection
  participant S as IDocumentStore

  VM->>PS: publish(drafts)
  PS->>D: live(path), collapsed into one list, kept for undo
  PS->>S: readAll(path), the stored numbers
  PS->>E: the draft's _items and the stored numbers
  E-->>PS: set 001…N with order, delete the rest
  PS->>S: commit live, history and draft removal (atomic)
  S-->>VM: done, or nothing stored
```

## 10. Replace and delete an image (1.7.0)

```mermaid
sequenceDiagram
  autonumber
  actor O as Owner
  participant VM as MediaManageViewModel
  participant U as MediaUsageService
  participant M as IMediaService
  participant LIB as MediaLibraryService

  O->>VM: Delete
  VM->>U: usages(), live and drafts
  alt the image is in use
    VM-->>O: refused, and the card lists where
  else not in use
    VM-->>O: asks to confirm
    O->>VM: Yes, delete
    VM->>M: remove(publicId), "not found" counts as done
    VM->>LIB: remove the entry
  end

  O->>VM: Replace, with a new file
  VM->>M: upload(file)
  VM->>LIB: register, copying the description
  VM->>U: replace(old, new), rewrites each use into drafts, without crops
  VM-->>O: "Replaced in N places as a draft"
```

## 11. Real-phone speed report (0012) and the visit counter (0018)

```mermaid
sequenceDiagram
  autonumber
  participant S as SiteShellViewModel
  participant R as BrowserVitalsReporter
  participant M as BrowserAfterLoad (own chunk)
  participant F as IHttpBackend → Firestore
  participant D as SpeedReportService / VisitsService (admin)

  S->>R: report(), when the shell starts
  R->>R: not a preview?
  R->>R: wait for page load, then 3 s
  R->>M: load the chunk, reports()
  M->>M: visit: listed page, a person, no opt-out, not the owner's browser, tab not counted yet?
  M-->>R: the visit at once
  R->>F: post to visits, failures ignored
  M->>M: PerformanceObserver (buffered)
  M-->>R: speed report, 5 s after the main content settles, or when the page is hidden
  R->>F: post to vitals, failures ignored
  D->>F: on request: read speed reports, delete those over 30 days
  D->>F: Visits or dashboard: each finished day → create visitDays/{day}, then delete its visits (500 per commit)
```

## 12. Send for approval, approve or send back (0019, 2.0.0)

```mermaid
sequenceDiagram
  autonumber
  actor M as Manager
  participant R as Review & publish
  participant A as ApprovalService
  participant F as Firestore (rules)
  actor O as Owner

  M->>R: tick changes, write a note, Send for approval
  R->>A: send(paths, note)
  A->>F: one commit: approvals/{id} waiting + locks/{draftKey} per draft
  F-->>A: allowed: own request, pages they see, locks only with it
  Note over M,F: the drafts are locked for managers, and the editor shows why
  O->>R: Waiting for your approval (badge)
  alt Approve and publish
    R->>A: approve(request, drafts read now)
    A->>F: one commit: live documents + history (approvedFrom) + answer + unlocks
  else Send back with a reason
    R->>A: sendBack(request, reason)
    A->>F: one commit: answer + unlocks
  end
  F-->>M: Your requests shows the answer
```

## 12a. A super manager answers for the owner, until their end (0024, 2.5.0)

```mermaid
sequenceDiagram
  autonumber
  actor S as Super manager
  participant AS as AccessService
  participant R as Review & publish
  participant A as ApprovalService
  participant F as Firestore (rules)
  actor O as Owner

  AS->>F: read roles/{uid}
  F-->>AS: superManager { untilMs }
  AS-->>S: Permissions: isSuper, actsAsOwner
  S->>R: Waiting for your approval (another manager's request)
  R->>A: approve(request, drafts read now)
  A->>F: one commit: live documents + history (approvedFrom, forOwner) + answer (answeredBy) + unlocks
  F-->>A: allowed: actsAsOwner() (request.time before untilMs)
  O->>R: dashboard: "1 change approved for you by a super manager"
  Note over AS,F: at untilMs AS emits ordinary permissions, and the rules refuse from that moment
```

## 13. AI help: a rewrite, and the leads analysis (0025, 2.6.0; 0029, 2.13.0)

```mermaid
sequenceDiagram
  autonumber
  actor O as Owner or manager
  participant A as AiAssistComponent
  participant S as IAiService (HttpAiService)
  participant F as Azure Function
  participant R as Firestore (roles)
  participant P as AI provider (Groq)

  O->>A: the ✦ chip (or Ctrl J), then Warmer
  A->>S: write({ rewrite, warmer, text, label, page, context })
  S->>F: POST /api/ai/write, Firebase ID token
  F->>R: read roles/{uid} with the caller's token (owner: no read)
  F->>F: check the request, count today's allowance
  F->>P: chat/completions with the key from settings
  P-->>F: the text
  F-->>S: { text } fitted to the field's limit
  S-->>A: the suggestion, shown word by word under the field
  O->>A: Use this (or Try again, or Discard)
  A-->>O: the field takes the text and autosaves as typing does, with Undo for 8 seconds
  Note over O,P: Analyse on Leads sends only counts (leadsSummary), and the function rebuilds them and refuses any other key
```

## 14. The chat on the site (0025, 2.7.0)

```mermaid
sequenceDiagram
  autonumber
  actor V as Visitor
  participant VM as HomeAssistantViewModel
  participant L as SITE_CHAT_LOADER
  participant F as Azure Function
  participant FS as Firestore (public REST)
  participant P as AI provider

  V->>VM: types a question
  VM->>L: the first typed question loads the chat client
  VM->>F: POST /api/ai/chat { question, last 4 messages }
  F->>F: AI_CHAT on? count the visitor (hashed) and the day
  F->>FS: published sections, minus hidden ones (kept 15 minutes)
  F->>P: the rules, the site's text, the conversation, the question
  P-->>F: an answer
  F-->>VM: { text }, at most 600 characters
  Note over VM,F: off, a limit, a failure, offline or past 12 s, and the script answers, as before
```

## 15. Adding a manager with their email (0030, 2.14.0)

```mermaid
sequenceDiagram
  autonumber
  actor O as Owner
  participant VM as TeamAccessViewModel
  participant A as IAccountService
  participant FB as Firebase Auth (accounts:signUp)
  participant R as RolesService (Firestore, rules)
  participant AU as IAuthService

  O->>VM: their email and settings, then Create and invite
  VM->>A: create(email)
  A->>FB: the site's web key, a random one-time password
  FB-->>A: their new id
  A-->>VM: the id
  VM->>R: save roles/{id} (only the owner may)
  VM->>AU: sendPasswordReset(email, /admin/sign-in)
  VM-->>O: their card, and "We've emailed them a link to set their password"
  Note over A,FB: a plain request, so the owner stays signed in
  alt email taken, or sign-up turned off
    A-->>VM: AccountError
    VM-->>O: why, and the box to paste their User UID
  end
```

## 16. Leads lose their personal details after 12 months (0032, 2.17.0)

Every admin view that lists or counts leads reads them through `LeadsService.leads()`, which also clears the details of
leads past `LEAD_KEEP_DAYS` (ADR-0023). The rules accept only that change, and only for a lead over 365 days old.

```mermaid
sequenceDiagram
  participant V as Admin view (menu count, dashboard, Leads, Visits)
  participant L as LeadsService
  participant S as IDocumentStore
  participant R as firestore.rules
  V->>L: leads()
  L->>S: readAll('proposals')
  S-->>L: every lead
  L->>L: isDueForAnonymising(lead, now): older than 366 days, not yet anonymised
  alt some are due
    L->>S: commitInBatches(Set: name, phone, email, message = "", anonymisedAt)
    S->>R: update proposals/{id}
    R-->>S: isLeadAnonymised: createdAt over 365 days old, only those fields
    S-->>L: done, or an error that is logged
  end
  L-->>V: leads newest first (the cleared ones say "Details removed after 12 months")
```
