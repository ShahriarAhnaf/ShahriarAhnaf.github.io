# Writing desk

These are substantive first drafts, prepared September 6, 2026 from public issues, PRs, and source. The Renode posts have `draft: true`; the CubeSolver post was published October 2, 2026. They are stored in this public GitHub repository, so draft does not mean confidential.

| Suggested order | File | Focus | Verified status |
| --- | --- | --- | --- |
| 1 | `posts/renode-wfe-missed-wakeup.md` | A firmware hang explained through interrupt ordering and event state | Maintainers reproduced the report and shipped their own fix/test; Ahnaf's PR was closed without merge |
| 2 | `posts/renode-thumb2-mov-sp.md` | Following a single instruction through a decoder and a failing/passing reproduction | Upstream PR #20 and issue #884 remain open as of September 6 |
| 3 | `posts/cubesolver-model-and-animation.md` | Why I made a solver: being bad at cubes, learning by building, and returning to a hobby project | Based on merged public work through CubeSolver commit `67796f5` |

Each post includes source links and a work record. Author-review notes are HTML comments at the end. Review the first-person framing, add any real traces or photos you want, set the publication date, and change `draft` to `false` when ready.

## Keep this a living record

Keep a published filename stable: it determines the permanent URL. Append dated entries to its Work record when a patch lands, a hypothesis changes, or a new experiment supplies evidence. Correct explanations in place, and note substantive corrections in that record. Distinguish proposed experiments from results you actually collected.

The articles link to permanent commits for implementation details and issue/PR pages for ongoing discussion. The drafting date is not the date the original work happened. The personal motivation in the CubeSolver draft comes directly from Ahnaf. Technical sources are public; private Simantic work was not included.

Potential follow-ups from other public repositories: LC-3 instruction decoding and measurement, or a trace through the CeePeeU pipeline. Research the actual implementation before turning those into claims; a README's wishlist is not evidence that a feature exists.

## Editorial direction — September 24, 2026

Review the CubeSolver story first (`posts/cubesolver-model-and-animation.md`); published October 2, 2026 after review. Next, develop one connected story about the Renode/tlib/SoftDevice hunt and how it led to Simantic, using the existing technical drafts as source material. Get Ahnaf's account of the chronology and turning point before writing the causal story; the technical reports alone do not establish it.

## RideSafe capstone story — December 25, 2026

`posts/ridesafe-ece498-capstone.md` is prepared for publication in the personal-projects release dated December 25, 2026. Its angle is the change from a phone video feed to a handlebar map, centered on Ahnaf and Bassam's camera, object detection, LCD, and mobile-connectivity work. The post credits all five teammates and keeps the later PCB, RISC-V, and simulation experiments outside the account of the March prototype.

The story uses the report and source history for chronology and technical details, including Ahnaf's camera-debugging commit messages. Ahnaf can expand it later with his account of the motivation, hardest debugging incident, and what he would change next. No late-night demo incident, personal cycling accident, or connection to founding Simantic is invented.

### Evidence checked

- Public project and team listing: [Waterloo's 2026 ECE showcase, Project 35](https://uwaterloo.ca/capstone-design/project-abstracts/2026-capstone-design-projects/2026-electrical-and-computer-engineering-capstone-designs#35), checked November 20, 2026.
- Local source repository: `/Users/anoof/dev/skool/capstone`, origin `hmolavi/ECE498-Capstone-Project`. The GitHub connector returned 404 for its README, so the article does not promise public code access or link to unverified public commits.
- `assets/ECE 498B - Group 35 - Final Report.pdf`, dated March 31, 2026: sections 1.3 (subsystems), 3.3.3 (BLE, packet layout, stale-camera fallback), 3.4.3 (phone-to-LCD change, pinhole approximation, display task), 4.1 (prototype photographs), 4.2 (observations and limitations), and 5.5 (contributions).
- Original photographs extracted from report page 28: image 1 (LCD) and image 3 (rear module), converted to JPEG as `public/images/blog/ridesafe-handlebar-display.jpg` and `ridesafe-rear-module.jpg`. These are actual prototype photos, not later CAD renders. Like other files under `public/`, they will be public whenever the site is deployed, even while the article remains a draft.
- Camera experiment at `328175dabadc990fb7ac9c18262b501821274aff`: `ameba_nn_object/distance_inference/le_full_infererence.py` confirms the width/focal-length approximation. This desktop experiment uses YOLOv8 Nano; it is not evidence that the embedded camera ran that model. The article deliberately omits a model-version claim.
- March integration history: `be14020d3c2721c910076e5f1ab004b20d9c910e` (camera packing), `2599382a5b9461b5244c28b52ee99b1143f093ea` (BLE integration), and `a7fcd926239e7a28de5bea41d0fa5327152e6ef0` (display math).
- Ahnaf supplied the repository URL in this chat on November 20. The draft's added camera-bring-up account uses his June 14 commits `97b0cce5` and `a21ccbfe`, including the actual latter patch's StreamIO wiring, client/detection separation, and logging; July 16 commit `328175da` supplies the recorded-video Python experiment. The draft quotes the enthusiasm in the commit message without repeating its unverified latency figure. Commit messages support the work chronology, not an invented account of the author's feelings or the project's founding motivation.

### Claims deliberately omitted

The report's protocol comparison, latency budget, detection-confidence figures, and battery estimates are not independently verified measurements here. It also makes an incorrect blanket claim that ESP-NOW has no encryption. None of those claims were carried into the post. No collision-prevention, weatherproofing, or production-readiness claim is made.
