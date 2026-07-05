# VWO – Digital Experience Optimization Platform
# Enterprise Test Cases & Requirement Traceability Matrix

---

## PART 1: TEST SCENARIOS

### Module 1: Experimentation & Testing (FR1)

| Scenario ID | Test Scenario | Priority | No. of Test Cases |
|-------------|---------------|----------|-------------------|
| TS-FR1-01 | A/B Test Creation & Configuration | P0 | 4 |
| TS-FR1-02 | Split URL Testing | P0 | 3 |
| TS-FR1-03 | Multivariate Testing | P1 | 3 |
| TS-FR1-04 | Test Variations & Version Management | P1 | 3 |
| TS-FR1-05 | Test Lifecycle & Scheduling | P0 | 3 |

### Module 2: SmartStats Engine (FR2)

| Scenario ID | Test Scenario | Priority | No. of Test Cases |
|-------------|---------------|----------|-------------------|
| TS-FR2-01 | Bayesian Statistical Analysis | P0 | 3 |
| TS-FR2-02 | Result Validation & Winner Declaration | P0 | 3 |

### Module 3: Visual & Code Editor (FR3)

| Scenario ID | Test Scenario | Priority | No. of Test Cases |
|-------------|---------------|----------|-------------------|
| TS-FR3-01 | WYSIWYG Visual Editor | P0 | 4 |
| TS-FR3-02 | Developer Code Editor | P1 | 3 |

### Module 4: Behavioral Insights (FR4)

| Scenario ID | Test Scenario | Priority | No. of Test Cases |
|-------------|---------------|----------|-------------------|
| TS-FR4-01 | Heatmap Generation (Click, Scroll, Focus) | P0 | 3 |
| TS-FR4-02 | Session Recordings | P0 | 3 |
| TS-FR4-03 | On-page Surveys & Feedback | P1 | 3 |
| TS-FR4-04 | Funnel Analytics | P0 | 3 |

### Module 5: Audience Targeting (FR5)

| Scenario ID | Test Scenario | Priority | No. of Test Cases |
|-------------|---------------|----------|-------------------|
| TS-FR5-01 | Audience Segmentation Creation | P0 | 3 |
| TS-FR5-02 | Behavioral & Attribute-based Targeting | P0 | 3 |

### Module 6: Real-time Reporting & Dashboards (FR6)

| Scenario ID | Test Scenario | Priority | No. of Test Cases |
|-------------|---------------|----------|-------------------|
| TS-FR6-01 | Real-time Dashboard Display | P0 | 3 |
| TS-FR6-02 | Report Generation & Export | P1 | 3 |

### Module 7: Personalization Engine (FR7)

| Scenario ID | Test Scenario | Priority | No. of Test Cases |
|-------------|---------------|----------|-------------------|
| TS-FR7-01 | Segment-based Personalization | P0 | 3 |
| TS-FR7-02 | Real-time Content Delivery | P0 | 3 |

### Module 8: Integration Connectors (FR8)

| Scenario ID | Test Scenario | Priority | No. of Test Cases |
|-------------|---------------|----------|-------------------|
| TS-FR8-01 | Third-party Platform Connectivity | P1 | 3 |
| TS-FR8-02 | Data Sync & Unified Workflows | P1 | 3 |

### Module 9: Collaboration & Workflow Management (FR9)

| Scenario ID | Test Scenario | Priority | No. of Test Cases |
|-------------|---------------|----------|-------------------|
| TS-FR9-01 | Kanban-style Workflow Management | P2 | 3 |
| TS-FR9-02 | Team Collaboration Tools | P2 | 2 |

### Module 10: Non-Functional Requirements

| Scenario ID | Test Scenario | Priority | No. of Test Cases |
|-------------|---------------|----------|-------------------|
| TS-NFR-01 | Performance – Response Time under 2s | P0 | 2 |
| TS-NFR-02 | Security – 2FA & RBAC | P0 | 3 |
| TS-NFR-03 | Security – Activity Logs | P1 | 2 |
| TS-NFR-04 | Scalability – High Visitor Load | P0 | 2 |
| TS-NFR-05 | Data Privacy – GDPR/CCPA Compliance | P0 | 2 |
| TS-NFR-06 | Reliability – 99.9% Uptime | P0 | 2 |

---

## PART 2: ENTERPRISE TEST CASES

### Module 1: Experimentation & Testing (FR1)

| Test Case ID | Requirement ID | Module | Feature | Priority | Severity | Preconditions | Test Scenario | Test Case Title | Test Steps | Test Data | Expected Result | Actual Result | Status | Automation Candidate | Regression Candidate | Remarks |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| TC-FR1-001 | FR1 | Experimentation & Testing | A/B Testing | P0 | Critical | User logged in with valid CRO Specialist account; Valid website integrated in VWO | TS-FR1-01 | Verify that user can create an A/B test with multiple variations | 1. Navigate to VWO Testing dashboard<br>2. Click "Create Test"<br>3. Select "A/B Test"<br>4. Enter test name and description<br>5. Add 3 variations (Variation A, B, C)<br>6. Define conversion goal and metric<br>7. Click "Save" | Test Name: "Homepage CTA Test"<br>Variations: 3<br>Goal: Click-through Rate | Test is created successfully with 3 variations; Variations listed in the test configuration | | | Yes | Yes | |
| TC-FR1-002 | FR1 | Experimentation & Testing | A/B Testing | P0 | Critical | Test created with variations; Goal configured | TS-FR1-01 | Verify that A/B test can be launched and traffic is distributed | 1. Open existing A/B test<br>2. Set traffic allocation (50/50)<br>3. Click "Launch"<br>4. Verify test status changes to "Running"<br>5. Validate traffic distribution in test summary | Traffic Split: 50% Control, 50% Variation | Test status is "Running"; Traffic distribution percentages match configuration | | | Yes | Yes | |
| TC-FR1-003 | FR1 | Experimentation & Testing | A/B Testing | P0 | High | A/B test is running | TS-FR1-01 | Verify that user can pause and resume a running A/B test | 1. Navigate to running test<br>2. Click "Pause"<br>3. Verify test status changes to "Paused"<br>4. Click "Resume"<br>5. Verify test status returns to "Running" | Test ID: Active running test | Test pauses immediately; Status updates correctly; Resume restarts test without data loss | | | Yes | Yes | |
| TC-FR1-004 | FR1 | Experimentation & Testing | A/B Testing | P0 | Critical | A/B test has concluded | TS-FR1-01 | Verify that user can declare a winner from concluded A/B test results | 1. Open concluded test<br>2. View SmartStats results<br>3. Click "Declare Winner"<br>4. Select winning variation<br>5. Confirm declaration | Winning Variation: Variation B with 95% confidence | Winner is declared; Winning variation is applied to live site; Results are documented | | | Yes | Yes | |
| TC-FR1-005 | FR1 | Experimentation & Testing | Split URL Testing | P0 | Critical | User logged in; Two different URLs available | TS-FR1-02 | Verify that user can create a Split URL test between two pages | 1. Navigate to Testing dashboard<br>2. Select "Split URL Test"<br>3. Enter control page URL and variation page URL<br>4. Set traffic allocation<br>5. Define goal metric<br>6. Launch test | URL Control: /page-a<br>URL Variation: /page-b | Split URL test is created and launched; Traffic routes to respective URLs | | | Yes | Yes | |
| TC-FR1-006 | FR1 | Experimentation & Testing | Split URL Testing | P0 | High | Split URL test is running | TS-FR1-02 | Verify that split URL test correctly redirects visitors based on allocation | 1. Open incognito browser tab<br>2. Navigate to control page URL<br>3. Observe URL displayed<br>4. Navigate multiple times<br>5. Verify distribution matches configured split | Split: 50/50 | Visitors are redirected according to traffic allocation; No cross-contamination | | | Yes | Yes | |
| TC-FR1-007 | FR1 | Experimentation & Testing | Split URL Testing | P1 | Medium | Split URL test running | TS-FR1-02 | Verify that split URL test results are tracked separately per URL | 1. Access test reporting dashboard<br>2. View results for control page<br>3. View results for variation page<br>4. Validate metrics are independent | Test with 2 URL variants | Results are segregated per URL; No metric overlap | | | Yes | Yes | |
| TC-FR1-008 | FR1 | Experimentation & Testing | Multivariate Testing | P1 | High | User logged in with Pro/Enterprise plan | TS-FR1-03 | Verify that user can create a Multivariate (MVT) test with multiple element combinations | 1. Navigate to Testing dashboard<br>2. Select "Multivariate Test"<br>3. Select page and define elements (headline, button, image)<br>4. Create combinations for each element<br>5. Set goals and launch | Elements: 3<br>Combinations per element: 2<br>Total: 6 combinations | MVT test is created; All element combinations are generated and selectable | | | Yes | Yes | |
| TC-FR1-009 | FR1 | Experimentation & Testing | Multivariate Testing | P1 | High | MVT test running | TS-FR1-03 | Verify that MVT test reports show performance per combination | 1. Open MVT test reporting<br>2. View results table by combination<br>3. Verify statistical data for each combination | 6 combinations running | Each combination shows individual performance metrics; Best performer is highlighted | | | Yes | Yes | |
| TC-FR1-010 | FR1 | Experimentation & Testing | Multivariate Testing | P1 | Medium | MVT test concluded | TS-FR1-03 | Verify that MVT test identifies winning element combination | 1. Review concluded MVT results<br>2. Check SmartStats analysis<br>3. Verify winning combination is suggested | MVT test with 6 combinations | Winning element combination is identified with statistical confidence | | | Yes | Yes | |
| TC-FR1-011 | FR1 | Experimentation & Testing | Test Variations | P1 | High | A/B test created but not launched | TS-FR1-04 | Verify that user can edit variations before test launch | 1. Open draft A/B test<br>2. Select Variation A<br>3. Modify element (change headline text)<br>4. Click "Update Variation"<br>5. Verify change is saved | Variation A Headline: "New Headline" | Variation is updated; Change reflects in preview | | | Yes | Yes | |
| TC-FR1-012 | FR1 | Experimentation & Testing | Test Variations | P1 | Medium | Test variations created | TS-FR1-04 | Verify that user can preview variations across devices | 1. Open test with variations<br>2. Click "Preview" for variation<br>3. Select Desktop view<br>4. Select Mobile view<br>5. Verify rendering | Devices: Desktop, Tablet, Mobile | Variation renders correctly on all device previews | | | No | Yes | Requires manual visual validation |
| TC-FR1-013 | FR1 | Experimentation & Testing | Test Variations | P1 | High | Test variations created | TS-FR1-04 | Verify that version history is maintained for each variation | 1. Edit variation and save<br>2. Edit variation again and save<br>3. Open version history<br>4. View previous versions<br>5. Restore previous version | 2 changes made to variation | Version history shows all changes; Restoring previous version works correctly | | | No | Yes | |
| TC-FR1-014 | FR1 | Experimentation & Testing | Test Scheduling | P0 | Critical | Test created but not launched | TS-FR1-05 | Verify that user can schedule test start and end dates | 1. Open draft test<br>2. Click "Schedule"<br>3. Set start date/time<br>4. Set end date/time<br>5. Click "Schedule Launch" | Start: 2026-07-10 09:00<br>End: 2026-07-24 18:00 | Test is scheduled; Status shows "Scheduled" with correct dates | | | Yes | Yes | |
| TC-FR1-015 | FR1 | Experimentation & Testing | Test Scheduling | P0 | Critical | Test scheduled but not started | TS-FR1-05 | Verify that scheduled test auto-launches at configured start time | 1. Schedule test for future time<br>2. Wait until scheduled time<br>3. Verify test status | Scheduled in 5 minutes | Test automatically starts at the configured time; Status changes to "Running" | | | Yes | Yes | |
| TC-FR1-016 | FR1 | Experimentation & Testing | Test Scheduling | P0 | High | Test is running | TS-FR1-05 | Verify that test auto-stops at configured end time | 1. Schedule test end time<br>2. Wait until end time<br>3. Verify test status | End time configured for 5 minutes ahead | Test automatically stops; Status changes to "Stopped" or "Concluded" | | | Yes | Yes | |

### Module 2: SmartStats Engine (FR2)

| Test Case ID | Requirement ID | Module | Feature | Priority | Severity | Preconditions | Test Scenario | Test Case Title | Test Steps | Test Data | Expected Result | Actual Result | Status | Automation Candidate | Regression Candidate | Remarks |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| TC-FR2-001 | FR2 | SmartStats Engine | Bayesian Analysis | P0 | Critical | A/B test has collected sufficient data | TS-FR2-01 | Verify that SmartStats displays Bayesian probability for each variation | 1. Open running test with collected data<br>2. Navigate to Results tab<br>3. View SmartStats panel<br>4. Verify probability percentages shown | Test with 500+ visitors per variation | SmartStats shows Bayesian probability; Probability values calculate correctly based on data | | | Yes | Yes | |
| TC-FR2-002 | FR2 | SmartStats Engine | Bayesian Analysis | P0 | Critical | Test running with data collection | TS-FR2-01 | Verify that SmartStats updates probability in real-time as new data arrives | 1. Monitor SmartStats panel<br>2. Wait for additional visitor data<br>3. Verify probability values update<br>4. Note before/after values | Test collecting live data | Probability values update dynamically as new data flows in | | | Yes | Yes | |
| TC-FR2-003 | FR2 | SmartStats Engine | Bayesian Analysis | P0 | High | Test with skewed data | TS-FR2-01 | Verify that SmartStats correctly handles low-traffic scenarios (insufficient data) | 1. Create test with minimal traffic<br>2. Check SmartStats panel<br>3. Verify appropriate messaging | Test with < 50 visitors per variation | SmartStats displays "Insufficient Data" warning; No premature conclusions | | | Yes | Yes | |
| TC-FR2-004 | FR2 | SmartStats Engine | Result Validation | P0 | Critical | Test has concluded | TS-FR2-02 | Verify that SmartStats declares a winner when statistical significance is reached | 1. Open concluded test<br>2. View SmartStats results<br>3. Check winner declaration<br>4. Verify confidence level | Test with 95%+ confidence | Winner is declared with confidence level displayed; Data is actionable | | | Yes | Yes | |
| TC-FR2-005 | FR2 | SmartStats Engine | Result Validation | P0 | High | Multiple tests concluded | TS-FR2-02 | Verify that test results are exportable in multiple formats | 1. Open concluded test<br>2. Click "Export"<br>3. Select CSV format<br>4. Select PDF format<br>5. Verify export content | Concluded A/B test | Results export in CSV and PDF; Exported data matches dashboard data | | | Yes | Yes | |
| TC-FR2-006 | FR2 | SmartStats Engine | Result Validation | P0 | High | Test running, no clear winner | TS-FR2-02 | Verify that SmartStats recommends extending test duration when needed | 1. Open test with early-stage data<br>2. Check recommendation panel<br>3. Verify message | Test with < 30% probability for any variation | SmartStats suggests to continue running test; Recommendation includes estimated sample size needed | | | Yes | Yes | |

### Module 3: Visual & Code Editor (FR3)

| Test Case ID | Requirement ID | Module | Feature | Priority | Severity | Preconditions | Test Scenario | Test Case Title | Test Steps | Test Data | Expected Result | Actual Result | Status | Automation Candidate | Regression Candidate | Remarks |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| TC-FR3-001 | FR3 | Visual & Code Editor | WYSIWYG Editor | P0 | Critical | User logged in; Test created; Visual Editor launched | TS-FR3-01 | Verify that user can modify page elements using the WYSIWYG visual editor | 1. Open test with Visual Editor<br>2. Select headline element on page<br>3. Click "Edit Text"<br>4. Enter new text<br>5. Click "Save Changes" | New Headline: "Optimized Headline" | Element text changes in real-time; Change is reflected in the editor preview | | | No | Yes | Requires manual visual validation |
| TC-FR3-002 | FR3 | Visual & Code Editor | WYSIWYG Editor | P0 | Critical | Visual Editor active | TS-FR3-01 | Verify that user can hide/remove page elements using the visual editor | 1. Launch Visual Editor<br>2. Select element (image/button)<br>3. Select "Hide Element"<br>4. Verify element disappears from preview<br>5. Save | Element: Hero banner image | Selected element is hidden in preview; Page layout adjusts accordingly | | | No | Yes | Requires manual visual validation |
| TC-FR3-003 | FR3 | Visual & Code Editor | WYSIWYG Editor | P0 | High | Visual Editor active | TS-FR3-01 | Verify that user can rearrange page elements via drag-and-drop | 1. Launch Visual Editor<br>2. Select element block (section/div)<br>3. Drag element to new position<br>4. Verify page layout reflows<br>5. Save | Element: CTA section (move above fold) | Element moves to new position; Layout reflows correctly; No broken styling | | | No | Yes | Requires manual validation |
| TC-FR3-004 | FR3 | Visual & Code Editor | WYSIWYG Editor | P0 | High | Visual changes saved | TS-FR3-01 | Verify that visual editor changes persist after saving and reopening | 1. Make changes in Visual Editor<br>2. Save test<br>3. Close and reopen test<br>4. Open Visual Editor<br>5. Verify changes | Edited headline and hidden badge | All previous changes are preserved; Editor loads with correct modifications | | | Yes | Yes | |
| TC-FR3-005 | FR3 | Visual & Code Editor | Code Editor | P1 | High | Test created; User has developer permissions | TS-FR3-02 | Verify that user can add custom CSS via the code editor | 1. Open test with Code Editor<br>2. Navigate to CSS tab<br>3. Enter custom CSS for variation<br>4. Preview variation<br>5. Save | Custom CSS: .cta-button { background: #ff6600; } | CSS is applied to variation; Preview renders with custom styles | | | Yes | Yes | |
| TC-FR3-006 | FR3 | Visual & Code Editor | Code Editor | P1 | High | Code editor active | TS-FR3-02 | Verify that user can add custom JavaScript via the code editor | 1. Open Code Editor<br>2. Navigate to JS tab<br>3. Enter custom JavaScript<br>4. Preview and validate<br>5. Save | JS: Analytics tracking push | JavaScript executes in variation; No console errors | | | Yes | Yes | |
| TC-FR3-007 | FR3 | Visual & Code Editor | Code Editor | P1 | Medium | Code editor changes applied | TS-FR3-02 | Verify that code editor provides syntax highlighting and error detection | 1. Open Code Editor<br>2. Enter malformed CSS<br>3. Enter valid JavaScript<br>4. Check error indicators | Invalid CSS, valid JS | Syntax highlighting works; Error indicators show for invalid code; Valid code has no errors | | | No | No | IDE-like feature validation |

### Module 4: Behavioral Insights (FR4)

| Test Case ID | Requirement ID | Module | Feature | Priority | Severity | Preconditions | Test Scenario | Test Case Title | Test Steps | Test Data | Expected Result | Actual Result | Status | Automation Candidate | Regression Candidate | Remarks |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| TC-FR4-001 | FR4 | Behavioral Insights | Heatmaps | P0 | Critical | VWO snippet installed on website; Sufficient visitor data collected | TS-FR4-01 | Verify that click heatmap is generated for a target page | 1. Navigate to Insights dashboard<br>2. Click "Heatmaps"<br>3. Select target page URL<br>4. Set date range<br>5. Click "Generate" | Page: /pricing<br>Date Range: Last 30 days | Click heatmap is generated; Hotspots shown with color gradient; Most-clicked areas are visible | | | No | Yes | Requires visual validation |
| TC-FR4-002 | FR4 | Behavioral Insights | Heatmaps | P0 | Critical | Click heatmap available | TS-FR4-01 | Verify that scroll heatmap shows how far users scroll down | 1. Open Heatmap dashboard<br>2. Toggle to "Scroll Heatmap"<br>3. Review scroll depth data<br>4. Verify fold-line indicator | Page: /features | Scroll heatmap displays; "Below the fold" area is clearly marked; Percentage of users who reached each section shown | | | No | Yes | Requires visual validation |
| TC-FR4-003 | FR4 | Behavioral Insights | Heatmaps | P1 | Medium | Focus/move heatmap data available | TS-FR4-01 | Verify that focus heatmap captures cursor movement and focus areas | 1. Open Heatmap dashboard<br>2. Select "Move/Focus Heatmap"<br>3. Review cursor movement data<br>4. Validate data rendering | Page: /signup | Focus heatmap displays cursor movement patterns on form fields | | | No | Yes | Requires visual validation |
| TC-FR4-004 | FR4 | Behavioral Insights | Session Recordings | P0 | Critical | VWO snippet installed; Session data collected | TS-FR4-02 | Verify that session recordings are available and playable | 1. Navigate to Insights dashboard<br>2. Click "Session Recordings"<br>3. Select a recorded session<br>4. Click "Play"<br>5. Observe playback | Recorded session from last 7 days | Session recording plays correctly; Mouse movements, clicks, and page navigation are visible | | | No | Yes | Requires manual viewing |
| TC-FR4-005 | FR4 | Behavioral Insights | Session Recordings | P0 | High | Session recordings available | TS-FR4-02 | Verify that session recordings can be filtered by user attributes | 1. Open Session Recordings<br>2. Click "Filter"<br>3. Filter by country<br>4. Filter by page visited<br>5. Apply filters | Country: USA<br>Page: /checkout | Recordings filter correctly; Only matching sessions are shown in list | | | Yes | Yes | |
| TC-FR4-006 | FR4 | Behavioral Insights | Session Recordings | P1 | Medium | Session recording is playing | TS-FR4-02 | Verify that session recording playback controls (play, pause, speed) function | 1. Play a session recording<br>2. Click "Pause"<br>3. Change playback speed to 2x<br>4. Change to 4x<br>5. Verify smooth operation | Session recording | Playback controls work; Speed changes take effect; Pause resumes correctly | | | Yes | Yes | |
| TC-FR4-007 | FR4 | Behavioral Insights | Surveys | P1 | High | User has Insights access | TS-FR4-03 | Verify that user can create an on-page survey | 1. Navigate to Insights<br>2. Click "Surveys"<br>3. Click "Create Survey"<br>4. Select survey type (NPS/CSAT/Custom)<br>5. Define questions<br>6. Set targeting rules<br>7. Publish | Survey Type: NPS<br>Question: "How likely are you to recommend us?" | Survey is created and published; Survey appears on targeted page | | | Yes | Yes | |
| TC-FR4-008 | FR4 | Behavioral Insights | Surveys | P1 | High | Survey is live on page | TS-FR4-03 | Verify that survey responses are collected and displayed in dashboard | 1. Complete survey on live page<br>2. Navigate to Survey Results<br>3. View response data<br>4. Verify response appears | NPS survey with 5 responses | Responses appear in dashboard; Data includes score breakdown | | | Yes | Yes | |
| TC-FR4-009 | FR4 | Behavioral Insights | Surveys | P1 | Medium | Survey published | TS-FR4-03 | Verify that survey targeting rules work correctly (page, audience, behavior) | 1. Create survey targeted to specific page only<br>2. Navigate to targeted page<br>3. Navigate to non-targeted page<br>4. Verify survey visibility | Survey targeted to /pricing page | Survey appears only on /pricing; Survey does not appear on other pages | | | Yes | Yes | |
| TC-FR4-010 | FR4 | Behavioral Insights | Funnel Analytics | P0 | Critical | Funnel data available | TS-FR4-04 | Verify that user can create a funnel with multiple steps | 1. Navigate to Insights<br>2. Click "Funnels"<br>3. Define funnel steps (Page URLs or Events)<br>4. Set step 1: Homepage<br>5. Set step 2: Product Page<br>6. Set step 3: Cart<br>7. Set step 4: Checkout<br>8. Save | Steps: / → /product → /cart → /checkout | Funnel is created; Steps are ordered correctly | | | Yes | Yes | |
| TC-FR4-011 | FR4 | Behavioral Insights | Funnel Analytics | P0 | Critical | Funnel created with data | TS-FR4-04 | Verify that funnel analytics displays drop-off rates per step | 1. Open created funnel<br>2. View visualization<br>3. Check conversion % per step<br>4. Check drop-off % per step | 4-step funnel | Each funnel step shows visitor count, conversion %, and drop-off rate | | | Yes | Yes | |
| TC-FR4-012 | FR4 | Behavioral Insights | Funnel Analytics | P0 | High | Funnel with significant drop-off | TS-FR4-04 | Verify that funnel identifies and highlights major drop-off points | 1. Open funnel with known drop-off<br>2. Review visualization<br>3. Verify highest drop-off step is highlighted | Page: /cart to /checkout step | Step with highest drop-off is visually highlighted; % drop-off is clearly displayed | | | Yes | Yes | |

### Module 5: Audience Targeting (FR5)

| Test Case ID | Requirement ID | Module | Feature | Priority | Severity | Preconditions | Test Scenario | Test Case Title | Test Steps | Test Data | Expected Result | Actual Result | Status | Automation Candidate | Regression Candidate | Remarks |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| TC-FR5-001 | FR5 | Audience Targeting | Segmentation | P0 | Critical | User logged in with sufficient permissions | TS-FR5-01 | Verify that user can create audience segments based on geographic attributes | 1. Navigate to Audiences<br>2. Click "Create Segment"<br>3. Set condition: Country = USA<br>4. Set condition: City = New York<br>5. Save segment | Country: USA, City: New York | Segment is created; Conditions are saved and displayed correctly | | | Yes | Yes | |
| TC-FR5-002 | FR5 | Audience Targeting | Segmentation | P0 | Critical | Segment created | TS-FR5-02 | Verify that audience segment can be applied to an A/B test | 1. Create A/B test<br>2. Navigate to Targeting settings<br>3. Select saved audience segment<br>4. Launch test<br>5. Verify only targeted users see variations | Segment: USA Users | Test is launched with audience targeting; Only users matching segment are included in the experiment | | | Yes | Yes | |
| TC-FR5-003 | FR5 | Audience Targeting | Segmentation | P0 | High | Running test with audience targeting | TS-FR5-02 | Verify that users outside the targeted segment are not included in the experiment | 1. Access site from non-targeted region (VPN)<br>2. Visit test page<br>3. Check experiment assignment<br>4. Verify control group behavior | Non-targeted country: India | Users outside segment are not bucketed into the experiment; Original page is served | | | Yes | Yes | |
| TC-FR5-004 | FR5 | Audience Targeting | Behavioral Targeting | P0 | High | Segment with behavioral conditions | TS-FR5-02 | Verify that audience targeting supports behavioral conditions (returning vs new visitors) | 1. Create segment: "Returning Visitors"<br>2. Set condition: Visit Count > 1<br>3. Apply to test<br>4. Verify with new visitor<br>5. Verify with returning visitor | Condition: Visit Count > 1 | New visitor does not enter test; Returning visitor is included in experiment | | | No | Yes | Requires cookie/session management |
| TC-FR5-005 | FR5 | Audience Targeting | Behavioral Targeting | P0 | High | Segment with custom attributes | TS-FR5-02 | Verify that audience targeting supports custom user attributes (logged-in status, plan type) | 1. Create segment: "Premium Users"<br>2. Set custom attribute: plan = premium<br>3. Apply to personalization<br>4. Verify with premium user<br>5. Verify with free user | Attribute: plan = premium | Premium user receives personalized experience; Free user sees default content | | | No | Yes | Requires backend attribute integration |

### Module 6: Real-time Reporting & Dashboards (FR6)

| Test Case ID | Requirement ID | Module | Feature | Priority | Severity | Preconditions | Test Scenario | Test Case Title | Test Steps | Test Data | Expected Result | Actual Result | Status | Automation Candidate | Regression Candidate | Remarks |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| TC-FR6-001 | FR6 | Reporting & Dashboards | Real-time Dashboard | P0 | Critical | A/B test is running and collecting data | TS-FR6-01 | Verify that real-time dashboard shows live experiment metrics | 1. Navigate to Dashboard<br>2. Select running experiment<br>3. View live metrics (visitors, conversions, conversion rate)<br>4. Monitor for 5 minutes | Running A/B test | Dashboard displays real-time visitor count, conversion count, and conversion rate; Metrics update as new data arrives | | | Yes | Yes | |
| TC-FR6-002 | FR6 | Reporting & Dashboards | Real-time Dashboard | P0 | Critical | Dashboard active with multiple tests | TS-FR6-01 | Verify that dashboard aggregates metrics across multiple experiments | 1. Navigate to main Dashboard<br>2. View overview panel<br>3. Verify all active experiments listed<br>4. Check aggregated conversion lift | 3 active experiments | Dashboard shows all active experiments; Aggregated lift/impact metrics are accurate | | | Yes | Yes | |
| TC-FR6-003 | FR6 | Reporting & Dashboards | Real-time Dashboard | P0 | High | Dashboard with data | TS-FR6-01 | Verify that dashboard data can be filtered by date range | 1. Open Dashboard<br>2. Click "Date Filter"<br>3. Select "Last 7 Days"<br>4. Select "Last 30 Days"<br>5. Verify metrics update | Date Range: Last 7 days vs Last 30 days | Metrics update to reflect selected date range; Chart and table data adjust accordingly | | | Yes | Yes | |
| TC-FR6-004 | FR6 | Reporting & Dashboards | Report Export | P1 | Medium | Concluded test with results | TS-FR6-02 | Verify that user can generate and download a detailed PDF report | 1. Open concluded test<br>2. Click "Generate Report"<br>3. Select "PDF" format<br>4. Select sections to include<br>5. Click "Download" | All test sections included | PDF report is generated; Report includes test settings, results, graphs, and SmartStats analysis | | | Yes | Yes | |
| TC-FR6-005 | FR6 | Reporting & Dashboards | Report Export | P1 | Medium | Test results available | TS-FR6-02 | Verify that CSV export includes raw data for custom analysis | 1. Open test results<br>2. Click "Export CSV"<br>3. Download file<br>4. Open in spreadsheet tool<br>5. Verify column structure | Concluded A/B test | CSV exports correctly; Contains visitor-level or daily-aggregated data; Columns are properly labeled | | | Yes | Yes | |
| TC-FR6-006 | FR6 | Reporting & Dashboards | Report Export | P1 | Low | Scheduled report exists | TS-FR6-02 | Verify that user can schedule automated weekly email reports | 1. Open test report<br>2. Click "Schedule"<br>3. Set frequency: Weekly<br>4. Set recipients<br>5. Confirm schedule | Frequency: Weekly, Recipients: test@example.com | Scheduled report is created; Email is delivered on scheduled day with correct data | | | Yes | Yes | |

### Module 7: Personalization Engine (FR7)

| Test Case ID | Requirement ID | Module | Feature | Priority | Severity | Preconditions | Test Scenario | Test Case Title | Test Steps | Test Data | Expected Result | Actual Result | Status | Automation Candidate | Regression Candidate | Remarks |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| TC-FR7-001 | FR7 | Personalization | Segment-based Personalization | P0 | Critical | User logged in; Audience segments available | TS-FR7-01 | Verify that user can create a personalized experience for a specific segment | 1. Navigate to Personalize<br>2. Click "Create Campaign"<br>3. Select "Personalized Experience"<br>4. Choose segment: "Returning Visitors"<br>5. Configure personalized content (custom banner)<br>6. Launch | Segment: Returning Visitors<br>Content: Welcome back banner | Personalized campaign is created; Segment is correctly linked to experience | | | Yes | Yes | |
| TC-FR7-002 | FR7 | Personalization | Segment-based Personalization | P0 | Critical | Personalization campaign running | TS-FR7-01 | Verify that personalized content is delivered to the correct segment in real-time | 1. Access site as returning visitor<br>2. Observe page content<br>3. Verify personalized banner displays<br>4. Access site as new visitor<br>5. Observe default content | Returning vs New visitor | Returning visitor sees personalized content; New visitor sees default experience | | | No | Yes | Requires cookie/visitor state management |
| TC-FR7-003 | FR7 | Personalization | Segment-based Personalization | P0 | High | Multiple personalization campaigns running | TS-FR7-01 | Verify that personalization campaigns do not conflict with active A/B tests | 1. Create A/B test on homepage<br>2. Create personalization campaign on same page<br>3. Verify both function correctly<br>4. Check targeted user experience | Overlapping page and segment | Personalization and A/B test coexist without conflicts; User gets correct combined experience | | | Yes | Yes | |
| TC-FR7-004 | FR7 | Personalization | Real-time Content | P0 | High | Personalization campaign with geographic targeting | TS-FR7-02 | Verify that real-time content delivery works for geolocation-based segments | 1. Create campaign: US visitors get USD pricing<br>2. Access from US IP<br>3. Access from UK IP<br>4. Verify pricing display | Segment: USA = USD, UK = GBP | US visitor sees USD prices; UK visitor sees GBP/pound pricing | | | No | Yes | Requires IP geolocation |
| TC-FR7-005 | FR7 | Personalization | Real-time Content | P0 | High | Personalization campaign with behavioral trigger | TS-FR7-02 | Verify that personalized content triggers based on user behavior (page visit, time on site) | 1. Set campaign: Show discount after 30s on page<br>2. Visit page<br>3. Wait 30 seconds<br>4. Verify popup/discount appears | Trigger: 30 seconds on page | Discount/personalized offer appears after 30 seconds without user action | | | No | Yes | Requires timing validation |

### Module 8: Integration Connectors (FR8)

| Test Case ID | Requirement ID | Module | Feature | Priority | Severity | Preconditions | Test Scenario | Test Case Title | Test Steps | Test Data | Expected Result | Actual Result | Status | Automation Candidate | Regression Candidate | Remarks |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| TC-FR8-001 | FR8 | Integration Connectors | Shopify Integration | P1 | High | VWO account with Enterprise plan; Shopify store credentials | TS-FR8-01 | Verify that VWO integrates with Shopify and syncs data | 1. Navigate to Integrations<br>2. Select "Shopify"<br>3. Click "Connect"<br>4. Authorize VWO access<br>5. Verify connection status | Shopify store URL: test-store.myshopify.com | VWO connects to Shopify successfully; Status shows "Connected" | | | No | Yes | Requires valid Shopify credentials |
| TC-FR8-002 | FR8 | Integration Connectors | Salesforce Integration | P1 | High | VWO account; Salesforce API credentials | TS-FR8-01 | Verify that VWO syncs experiment data to Salesforce | 1. Navigate to Integrations<br>2. Select "Salesforce"<br>3. Configure integration<br>4. Test connection<br>5. Sync test results | Salesforce credentials | Integration connects and authenticates; Experiment data syncs to Salesforce dashboard | | | No | Yes | Requires valid Salesforce API access |
| TC-FR8-003 | FR8 | Integration Connectors | Google Analytics | P1 | High | Google Analytics account connected | TS-FR8-01 | Verify that VWO pushes experiment data to Google Analytics for extended reporting | 1. Connect Google Analytics integration<br>2. Launch A/B test<br>3. Navigate to Google Analytics<br>4. Check for VWO experiment data | GA Property: UA-XXXXX | Google Analytics shows VWO experiment data; Goals and events are tracked correctly | | | Yes | Yes | |
| TC-FR8-004 | FR8 | Integration Connectors | Data Sync | P1 | Medium | Segment integration configured | TS-FR8-02 | Verify that VWO sends data to CDP platforms (Segment, Snowflake) | 1. Configure Segment integration<br>2. Launch experiment<br>3. Navigate to Segment debugger<br>4. Verify events received | Segment write key configured | VWO sends experiment and event data to Segment; Data structure matches schema | | | Yes | Yes | |
| TC-FR8-005 | FR8 | Integration Connectors | Data Sync | P1 | Medium | Integration connected | TS-FR8-02 | Verify that integration disconnection is handled gracefully | 1. Disconnect integration<br>2. Verify status shows "Disconnected"<br>3. Run tests normally<br>4. Check no errors in console | Disconnect Google Analytics | VWO continues functioning without the integration; Console shows no errors; Appropriate warning is displayed | | | Yes | Yes | |

### Module 9: Collaboration & Workflow Management (FR9)

| Test Case ID | Requirement ID | Module | Feature | Priority | Severity | Preconditions | Test Scenario | Test Case Title | Test Steps | Test Data | Expected Result | Actual Result | Status | Automation Candidate | Regression Candidate | Remarks |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| TC-FR9-001 | FR9 | Workflow Management | Kanban Board | P2 | Medium | User logged in with project access | TS-FR9-01 | Verify that Kanban board displays experiment pipeline in stages | 1. Navigate to Plan module<br>2. View Kanban board<br>3. Verify columns: Ideas, Draft, Scheduled, Running, Concluded<br>4. Verify experiment cards in each column | 5 experiments in various stages | Kanban board displays all stages correctly; Experiment cards are in appropriate columns | | | Yes | Yes | |
| TC-FR9-002 | FR9 | Workflow Management | Kanban Board | P2 | Medium | Experiments in pipeline | TS-FR9-02 | Verify that user can move experiments across Kanban stages via drag-and-drop | 1. Open Kanban board<br>2. Drag experiment from "Ideas" to "Draft"<br>3. Verify status updates<br>4. Check experiment detail page | Experiment: "Homepage CTA Test" | Experiment moves to "Draft" stage; Status updates in experiment detail; No data loss | | | No | Yes | Drag-and-drop requires manual test |
| TC-FR9-003 | FR9 | Workflow Management | Collaboration | P2 | Medium | Team members added to workspace | TS-FR9-02 | Verify that team members can comment on experiments | 1. Open experiment details<br>2. Click "Add Comment"<br>3. Enter comment text<br>4. Tag team member using @mention<br>5. Submit | Comment: "Let's review this variation" @username | Comment is added; Tagged member receives notification; Thread is visible to all | | | Yes | Yes | |
| TC-FR9-004 | FR9 | Workflow Management | Collaboration | P2 | Low | Experiment with comments and activity | TS-FR9-02 | Verify that experiment activity log tracks all changes | 1. Make changes to experiment (edit, launch, pause)<br>2. Navigate to Activity Log<br>3. Verify all actions are recorded with timestamps and user names | Actions: Edit, Launch, Pause | Activity log shows all changes; Timestamps are accurate; User names are associated with each action | | | Yes | Yes | |

### Module 10: Non-Functional Requirements

| Test Case ID | Requirement ID | Module | Feature | Priority | Severity | Preconditions | Test Scenario | Test Case Title | Test Steps | Test Data | Expected Result | Actual Result | Status | Automation Candidate | Regression Candidate | Remarks |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| TC-NFR-001 | NFR1 | Performance | Response Time | P0 | Critical | Visual Editor launched; Test page loaded | TS-NFR-01 | Verify that the visual editor loads within 2 seconds | 1. Open Visual Editor for a test page<br>2. Measure time from click to editor loaded<br>3. Record response time<br>4. Repeat 5 times | Standard test page | Visual editor loads in ≤ 2 seconds in 80% of attempts | | | Yes | Yes | Use browser performance tools |
| TC-NFR-002 | NFR1 | Performance | Response Time | P0 | High | Dashboard with multiple experiments | TS-NFR-01 | Verify that dashboard page loads within 3 seconds with 10+ experiments | 1. Ensure 10+ experiments exist<br>2. Navigate to Dashboard<br>3. Measure full page load time<br>4. Repeat 3 times | 10+ experiments | Dashboard loads in ≤ 3 seconds; No UI lag after load | | | Yes | Yes | |
| TC-NFR-003 | NFR2 | Security | 2FA | P0 | Critical | Valid user credentials | TS-NFR-02 | Verify that 2FA is enforced during login | 1. Navigate to VWO login page<br>2. Enter valid email and password<br>3. Click "Login"<br>4. Observe 2FA challenge<br>5. Enter valid TOTP code<br>6. Verify access granted | Credentials with 2FA enabled | 2FA challenge appears after password validation; Valid TOTP grants access; Invalid TOTP is rejected | | | Yes | Yes | |
| TC-NFR-004 | NFR2 | Security | RBAC | P0 | Critical | Admin and Editor user accounts exist | TS-NFR-02 | Verify that Role-Based Access Control restricts unauthorized actions | 1. Log in as "Viewer" role<br>2. Navigate to Create Test<br>3. Verify "Create" button is disabled<br>4. Log in as "Editor" role<br>5. Verify "Create" button is enabled | Roles: Viewer, Editor, Admin | Viewer cannot create/edit tests; Editor can create tests; Admin has full access | | | Yes | Yes | Test each role boundary |
| TC-NFR-005 | NFR2 | Security | Access Control | P0 | Critical | Multiple workspaces exist | TS-NFR-03 | Verify that users cannot access experiments from workspaces they are not members of | 1. Create Workspace A and Workspace B<br>2. Assign User1 only to Workspace A<br>3. Log in as User1<br>4. Attempt to access Workspace B | Workspace B URL | User1 sees 403/Not Found; Workspace B experiments are not listed | | | Yes | Yes | |
| TC-NFR-006 | NFR2 | Security | Activity Logs | P1 | High | User performs various actions | TS-NFR-03 | Verify that all user actions are logged in the activity log | 1. Login to platform<br>2. Create an experiment<br>3. Edit experiment name<br>4. Launch experiment<br>5. Navigate to Activity Log<br>6. Verify entries | Actions: Login, Create, Edit, Launch | All actions are recorded with timestamp, user email, action type, and details | | | Yes | Yes | |
| TC-NFR-007 | NFR2 | Security | Activity Logs | P1 | Medium | Activity logs available | TS-NFR-03 | Verify that activity logs are searchable and filterable | 1. Navigate to Activity Logs<br>2. Filter by action type (Create)<br>3. Filter by date range<br>4. Search by keyword<br>5. Verify results | Filter: Action=Create, Date=Last 7 days | Filters and search return accurate results; Filtered list matches criteria | | | Yes | Yes | |
| TC-NFR-008 | NFR3 | Scalability | Load Handling | P0 | Critical | Test with configurable traffic | TS-NFR-04 | Verify that the platform maintains performance under high visitor load | 1. Configure A/B test<br>2. Simulate 10,000 concurrent visitors<br>3. Monitor response times<br>4. Verify no errors | Load: 10K concurrent visitors | System remains stable; Response times stay within SLA; No 5xx errors | | | Yes | Yes | Requires load testing tool |
| TC-NFR-009 | NFR3 | Scalability | Load Handling | P0 | High | Multiple tests running simultaneously | TS-NFR-04 | Verify that running multiple concurrent experiments does not degrade performance | 1. Launch 20 concurrent A/B tests<br>2. Monitor platform dashboard<br>3. Check load times<br>4. Verify SmartStats accuracy | 20 concurrent experiments | All 20 tests run simultaneously; Dashboard loads within acceptable time; Stats remain accurate | | | Yes | Yes | |
| TC-NFR-010 | NFR4 | Data Privacy | GDPR Compliance | P0 | Critical | EU user accessing the platform | TS-NFR-05 | Verify that the platform displays GDPR cookie consent banner for EU visitors | 1. Access VWO from EU IP address<br>2. Observe cookie consent banner<br>3. Review banner options<br>4. Accept/reject cookies | EU visitor | GDPR consent banner displays; User can accept or reject; Cookie preferences are respected | | | No | Yes | Requires EU IP simulation |
| TC-NFR-011 | NFR4 | Data Privacy | Data Anonymization | P0 | Critical | GDPR settings configured | TS-NFR-05 | Verify that session recordings anonymize personal data when GDPR mode is enabled | 1. Enable GDPR anonymization in settings<br>2. Record a test session containing PII<br>3. Play back recording<br>4. Verify PII is masked | Session with form containing email | PII (email, phone) is masked/redacted in recording; User input fields are hidden | | | No | Yes | Requires manual verification |
| TC-NFR-012 | NFR5 | Reliability | Uptime | P0 | Critical | Platform monitoring access | TS-NFR-06 | Verify that the platform is accessible during maintenance windows as per SLA | 1. Monitor platform availability<br>2. Check status page<br>3. Verify uptime over 30-day period<br>4. Compare against 99.9% SLA | 30-day monitoring period | Platform availability meets 99.9% uptime; Downtime is within SLA allowance | | | Yes | Yes | |
| TC-NFR-013 | NFR5 | Reliability | Error Handling | P0 | High | Network issue simulated | TS-NFR-06 | Verify that the platform handles API failures gracefully with user-friendly error messages | 1. Simulate API failure (disconnect network)<br>2. Perform experiment action<br>3. Observe error message<br>4. Restore network<br>5. Verify recovery | Network disconnected | User sees friendly error message; No data loss; Platform recovers automatically after network restoration | | | Yes | Yes | |

---

## PART 3: REQUIREMENT TRACEABILITY MATRIX (RTM)

| Requirement ID | Requirement Description | Priority | Module | Test Scenario Count | Test Case Count | Coverage Type | Automation Coverage | Regression Coverage |
|---|---|---|---|---|---|---|---|---|
| FR1 | A/B, Split URL & Multivariate Testing | Must | Experimentation & Testing | 5 | 16 | Functional, Positive, Negative | 14 (87.5%) | 16 (100%) |
| FR2 | SmartStats Bayesian Analysis Engine | Must | SmartStats Engine | 2 | 6 | Functional, Statistical | 6 (100%) | 6 (100%) |
| FR3 | Visual & Code Editor | Must | Visual & Code Editor | 2 | 7 | Functional, GUI, Developer | 4 (57%) | 7 (100%) |
| FR4 | Heatmaps, Session Recordings, Surveys, Funnels | Must | Behavioral Insights | 4 | 12 | Functional, Visual, Analytics | 8 (67%) | 12 (100%) |
| FR5 | Audience Targeting | High | Audience Targeting | 2 | 5 | Functional, Segmentation, Behavioral | 3 (60%) | 5 (100%) |
| FR6 | Real-time Reporting & Dashboards | Must | Reporting & Dashboards | 2 | 6 | Functional, Reporting, Data Export | 6 (100%) | 6 (100%) |
| FR7 | Personalization Engine | High | Personalization | 2 | 5 | Functional, Personalization, Real-time | 2 (40%) | 5 (100%) |
| FR8 | Integration Connectors | High | Integration Connectors | 2 | 5 | Integration, API, Data Sync | 3 (60%) | 5 (100%) |
| FR9 | Collaboration & Workflow Management | Medium | Workflow Management | 2 | 4 | Functional, UI, Collaboration | 3 (75%) | 4 (100%) |
| NFR1 | Performance (Response < 2s) | Must | Performance | 1 | 2 | Non-Functional, Performance | 2 (100%) | 2 (100%) |
| NFR2 | Security (2FA, RBAC, Activity Logs) | Must | Security | 2 | 5 | Non-Functional, Security | 5 (100%) | 5 (100%) |
| NFR3 | Scalability (High Visitor Volume) | Must | Scalability | 1 | 2 | Non-Functional, Performance, Load | 2 (100%) | 2 (100%) |
| NFR4 | Data Privacy (GDPR, CCPA) | Must | Data Privacy | 1 | 2 | Non-Functional, Compliance, Legal | 0 (0%) | 2 (100%) |
| NFR5 | Reliability (99.9% Uptime SLA) | Must | Reliability | 1 | 2 | Non-Functional, Reliability | 2 (100%) | 2 (100%) |

### Summary

| Metric | Count |
|--------|-------|
| Total Functional Requirements Covered | 9 / 9 (100%) |
| Total Non-Functional Requirements Covered | 5 / 5 (100%) |
| Total Test Scenarios | 28 |
| Total Test Cases | 79 |
| Automation Candidate Test Cases | 60 (76%) |
| Regression Candidate Test Cases | 79 (100%) |
| Manual-only Test Cases | 19 (24%) |
| Smoke Candidate Test Cases (P0) | 42 (53%) |
