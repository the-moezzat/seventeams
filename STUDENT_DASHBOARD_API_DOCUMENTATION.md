# Student Dashboard API Documentation

Complete reference for the `studentDashboard(studentId)` and `studentSessions(...)` GraphQL queries.

---

## Queries

```graphql
# Get full student analytics
studentDashboard(studentId: String!): StudentDashboard

# Get paginated sessions with filters
studentSessions(
  studentId: String!
  skip: Int
  take: Int
  startedAtFrom: DateTime
  startedAtTo: DateTime
  endedAtFrom: DateTime
  endedAtTo: DateTime
): StudentSessionsPaginated
```

---

# Student Dashboard

## 1. Cards (KPI Metrics)

Summary statistics displayed as number cards.

| Field | Type | Description | Calculation |
|-------|------|-------------|-------------|
| `totalSessions` | Int | Completed VR sessions | Count where `startedAt` AND `endedAt` exist |
| `avgPracticalGrade` | Float | Average practical test score | Mean of `practicalTestGrade` (0-100%) |
| `avgTheoreticalGrade` | Float | Average theoretical test score | Mean of `theoreticalTestGrade` (0-100%) |
| `totalVRTime` | Int | Total VR training time (minutes) | Sum of `totalTrainingTime` |
| `completionRate` | Float | Experiment completion rate (%) | `(completedExperiments / totalExperiments) × 100` |
| `totalExperiments` | Int | Total assigned experiments | Count of StudentExperiment records |
| `completedExperiments` | Int | Fully completed experiments | Count where `progress >= 100` |
| `currentStreak` | Int | Current consecutive activity days | Days of unbroken daily activity |
| `bestStreak` | Int | Longest activity streak ever | Maximum consecutive days with sessions |

### Streak Calculation

1. Get all unique dates when student had VR sessions
2. Sort dates chronologically
3. Count consecutive days (no gaps)
4. **Current streak** = ongoing streak if last activity was today or yesterday
5. **Best streak** = maximum streak in history

---

## 2. Charts

### progressRing

Circular progress indicator showing completion status.

| Field | Type | Description |
|-------|------|-------------|
| `completionPercentage` | Float | Overall completion % (0-100) |
| `completed` | Int | Number of completed experiments |
| `total` | Int | Total assigned experiments |

### gradeTrend

Line chart showing grade progression over time.

| Field | Type | Description |
|-------|------|-------------|
| `date` | String | Date (YYYY-MM-DD) |
| `practicalGrade` | Float | Practical grade for that experiment |
| `theoreticalGrade` | Float | Theoretical grade |
| `avgGrade` | Float | Average of practical + theoretical |
| `experimentName` | String | Name of the experiment |

> **Use Case**: Track if student is improving or declining over time.

### timeVsGradeScatter

Scatter plot showing relationship between time spent and grades.

| Field | Type | Description |
|-------|------|-------------|
| `experimentName` | String | Experiment name |
| `timeSpent` | Float | Total training time (minutes) |
| `avgGrade` | Float | Average grade |
| `practicalGrade` | Float | Practical grade |
| `theoreticalGrade` | Float | Theoretical grade |

> **Use Case**: Identify if more time correlates with better performance.

### weeklyActivity

Bar/line chart showing sessions per week (last 4 weeks).

| Field | Type | Description |
|-------|------|-------------|
| `label` | String | Week label ("Week 1", "Week 2", etc.) |
| `value` | Float | Number of sessions that week |

---

## 3. Experiment Performance

Detailed performance for each experiment attempt.

| Field | Type | Description |
|-------|------|-------------|
| `experimentId` | String | Experiment ID |
| `experimentName` | String | Experiment name |
| `chapterName` | String | Chapter name |
| `courseName` | String | Course/subject name |
| `practicalGrade` | Float | Practical test grade (0-100) |
| `theoreticalGrade` | Float | Theoretical test grade (0-100) |
| `avgGrade` | Float | Average of both grades |
| `timeSpent` | Int | Training time (minutes) |
| `progress` | Float | Completion percentage (0-100) |
| `completedAt` | String | ISO timestamp when completed |
| `attempts` | Int | Number of training attempts |

> **Use Case**: Bar chart comparing practical vs theoretical per experiment.

---

## 4. Strengths & Weaknesses

### strongSubjects / weakSubjects

| Field | Type | Description |
|-------|------|-------------|
| `subjectName` | String | Course/subject name |
| `avgGrade` | Float | Average grade in this subject |
| `experimentCount` | Int | Number of experiments in subject |
| `totalTime` | Int | Total time spent (minutes) |

**Classification**:
- **Strong**: avgGrade ≥ 70%
- **Weak**: avgGrade < 70%

### masteryExperiments

Experiments where student excels (low time, high grade).

| Field | Type | Description |
|-------|------|-------------|
| `experimentName` | String | Experiment name |
| `timeSpent` | Int | Time spent (minutes) |
| `avgGrade` | Float | Average grade |
| `insight` | String | "Quick learning with high performance" |

**Criteria**: `timeSpent < avgTime` AND `grade > avgGrade`

### confusionExperiments

Experiments where student struggles (high time, low grade).

| Field | Type | Description |
|-------|------|-------------|
| `experimentName` | String | Experiment name |
| `timeSpent` | Int | Time spent (minutes) |
| `avgGrade` | Float | Average grade |
| `insight` | String | "Needs more support or different approach" |

**Criteria**: `timeSpent > avgTime` AND `grade < avgGrade`

### radarChart

Data for radar/spider chart showing subject-wise performance.

| Field | Type | Description |
|-------|------|-------------|
| `subject` | String | Subject/course name |
| `score` | Float | Average grade in that subject (0-100) |

### insights

Auto-generated insight cards with recommendations.

| Field | Type | Description |
|-------|------|-------------|
| `type` | String | "strength", "weakness", "positive", "warning" |
| `title` | String | Short title |
| `description` | String | Detailed explanation |
| `metric` | Float | Associated metric value |

**Generated Insights**:

| Insight | When Generated |
|---------|----------------|
| Practical vs Theory comparison | When difference ≥ 5% |
| Weak subject alert | When student has subjects with avgGrade < 70% |
| Strong subject highlight | When student has subjects with avgGrade ≥ 70% |
| Improvement trend | When improvement rate ≠ 0 |

**Example Insights**:
- "Your practical skills outperform theory by 18%"
- "You struggle most in Thermodynamics experiments"
- "Your grades have improved by 12 points recently"

---

## 5. Learning Patterns

Additional analytics about study behavior.

| Field | Type | Description | Calculation |
|-------|------|-------------|-------------|
| `preferredTimeOfDay` | String | When student is most active | Most common session start hour |
| `avgSessionDuration` | Float | Average session length (minutes) | Mean of (endedAt - startedAt) |
| `improvementRate` | Float | Grade improvement trend | recentAvgGrade - earlyAvgGrade |
| `consistencyScore` | Float | Study regularity (0-100) | Based on variance in session gaps |

### preferredTimeOfDay

| Value | Hours |
|-------|-------|
| Morning | 05:00 - 11:59 |
| Afternoon | 12:00 - 16:59 |
| Evening | 17:00 - 20:59 |
| Night | 21:00 - 04:59 |

### practicalVsTheoretical

| Field | Type | Description |
|-------|------|-------------|
| `practicalAvg` | Float | Average practical grade |
| `theoreticalAvg` | Float | Average theoretical grade |
| `difference` | Float | practicalAvg - theoreticalAvg |
| `stronger` | String | "Practical" or "Theoretical" |

### consistencyScore

Measures how regularly the student studies.

| Score Range | Meaning |
|-------------|---------|
| 80-100 | Highly consistent (daily/regular) |
| 50-80 | Moderately consistent |
| 20-50 | Irregular study pattern |
| 0-20 | Very inconsistent |

---

# Student Sessions Query

Paginated list of student sessions with date filters.

## Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `studentId` | String! | Yes | Student ID |
| `skip` | Int | No | Offset for pagination (default: 0) |
| `take` | Int | No | Limit for pagination (default: 10) |
| `startedAtFrom` | DateTime | No | Filter sessions started after this date |
| `startedAtTo` | DateTime | No | Filter sessions started before this date |
| `endedAtFrom` | DateTime | No | Filter sessions ended after this date |
| `endedAtTo` | DateTime | No | Filter sessions ended before this date |

## Response

| Field | Type | Description |
|-------|------|-------------|
| `sessions` | Array | List of session items |
| `total` | Int | Total matching sessions |
| `skip` | Int | Current offset |
| `take` | Int | Current limit |
| `hasMore` | Boolean | Whether more pages exist |

### Session Item

| Field | Type | Description |
|-------|------|-------------|
| `id` | String | StudentExperiment ID |
| `experimentId` | String | Experiment ID |
| `experimentName` | String | Experiment name |
| `chapterName` | String | Chapter name |
| `courseName` | String | Course name |
| `startedAt` | String | Session start time (ISO) |
| `endedAt` | String | Session end time (ISO) |
| `duration` | Int | Duration in minutes |
| `practicalGrade` | Float | Practical grade |
| `theoreticalGrade` | Float | Theoretical grade |
| `progress` | Float | Completion % |
| `totalTrainingTime` | Int | Total training time (minutes) |

## Example: Filter by Date Range

Get sessions from January 2026:

```graphql
studentSessions(
  studentId: "student-123"
  startedAtFrom: "2026-01-01T00:00:00Z"
  startedAtTo: "2026-01-31T23:59:59Z"
  skip: 0
  take: 20
) {
  sessions { ... }
  total
  hasMore
}
```
