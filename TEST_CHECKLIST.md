# AI Resume Builder — Test Checklist

## 1. All form sections save to localStorage
- [ ] Fill Personal Info (name, email, phone, location) → refresh → data persists
- [ ] Add Summary → refresh → persists
- [ ] Add Education, Experience, Projects → refresh → persists
- [ ] Add skills (Technical, Soft, Tools) → refresh → persists
- [ ] Add Links (GitHub, LinkedIn) → refresh → persists

## 2. Live preview updates in real-time
- [ ] Type in any form field → preview updates immediately
- [ ] Add/remove skill chip → preview updates
- [ ] Add/remove project → preview updates
- [ ] Add experience with description → preview shows it

## 3. Template switching preserves data
- [ ] Fill form with data
- [ ] Switch Classic → Modern → Minimal → data unchanged
- [ ] Layout changes (single-column, two-column, etc.) but content stays

## 4. Color theme persists after refresh
- [ ] Select Navy (or any color) on /builder or /preview
- [ ] Refresh page → color still selected
- [ ] Navigate away and back → color persists

## 5. ATS score calculates correctly
- [ ] Empty form → score 0
- [ ] Add name → +10
- [ ] Add email → +10
- [ ] Add summary > 50 chars → +10
- [ ] Add 1 experience with bullets → +15
- [ ] Add 1 education → +10
- [ ] Add 5+ skills → +10
- [ ] Add 1 project → +10
- [ ] Add phone → +5
- [ ] Add LinkedIn → +5
- [ ] Add GitHub → +5
- [ ] Add action verb to summary (e.g. "built") → +10

## 6. Score updates live on edit
- [ ] On /builder, add name → score increases immediately
- [ ] Add more fields → score updates without refresh
- [ ] Remove content → score decreases

## 7. Export buttons work
- [ ] Copy Resume as Text → paste in Notepad → plain text with sections
- [ ] Download PDF → print dialog opens (or save as PDF)
- [ ] Toast appears: "PDF export ready! Check your downloads."

## 8. Empty states handled gracefully
- [ ] Empty form → preview shows "Your resume will appear here..."
- [ ] Empty project → shows "Untitled Project"
- [ ] Missing name → shows "Your Name" placeholder
- [ ] No skills → skills section hidden in preview

## 9. Mobile responsive layout works
- [ ] Resize to < 768px → builder columns stack vertically
- [ ] Template thumbnails wrap
- [ ] Preview header stacks
- [ ] No horizontal scroll

## 10. No console errors on any page
- [ ] Open / → no errors
- [ ] Open /builder → no errors
- [ ] Open /preview → no errors
- [ ] Open /proof → no errors
- [ ] Open /rb/01-problem → no errors
- [ ] Perform common actions (add data, switch template, export) → no errors
