# ALGOTRACK AI API Documentation

Base URL:

```text
http://localhost:5000/api
```

## Authentication

### POST `/auth/register`

### POST `/auth/login`

### GET `/auth/me`

Headers:

```text
Authorization: Bearer <token>
```

## Profile

### GET `/profile`

### PUT `/profile`

Request:

```json
{
  "name": "Ada Lovelace",
  "leetcode_username": "neetcode"
}
```

## LeetCode

### GET `/leetcode/:username`

Response shape:

```json
{
  "totalSolved": 420,
  "easySolved": 160,
  "mediumSolved": 210,
  "hardSolved": 50,
  "contestRating": 1678.12,
  "ranking": 14231,
  "contests": [],
  "monthlyActivity": []
}
```

## Analysis

### GET `/analysis/topics`

Response:

```json
{
  "weakTopics": ["Graphs", "DP", "Backtracking"]
}
```

## AI

### GET `/api/ai/test`

Protected smoke test that sends a simple prompt to OpenRouter and returns the model response.

Response:

```json
{
  "success": true,
  "data": {
    "response": "OpenRouter is working"
  }
}
```

### POST `/api/ai/study-plan`

Request:

```json
{
  "solvedProblems": 420,
  "contestRating": 1678,
  "weakTopics": ["Graphs", "DP", "Backtracking"]
}
```

Response:

```json
{
  "roadmap": [],
  "source": "openrouter"
}
```

If OpenRouter fails, the endpoint falls back to the rule-based planner and includes `fallbackReason`.

### POST `/api/ai/coach`

Request:

```json
{
  "solvedProblems": 420,
  "contestRating": 1678,
  "weakTopics": ["Graphs", "DP", "Backtracking"],
  "easySolved": 160,
  "mediumSolved": 210,
  "hardSolved": 50
}
```

Response:

```json
{
  "success": true,
  "data": {
    "strengths": [],
    "weaknesses": [],
    "recommendations": [],
    "summary": ""
  }
}
```

### POST `/api/ai/explain-problem`

Request:

```json
{
  "title": "Number of Islands",
  "topic": "Graphs",
  "difficulty": "Medium",
  "userProfile": {}
}
```

Response:

```json
{
  "success": true,
  "data": {
    "explanation": ""
  }
}
```

## Recommendations

### GET `/recommendations`

Response:

```json
{
  "weakTopics": ["Graphs", "DP", "Backtracking"],
  "userProfile": {
    "solvedProblems": 420
  },
  "recommendations": [
    {
      "title": "Number of Islands",
      "topic": "Graphs",
      "difficulty": "Medium",
      "url": "https://leetcode.com/problems/number-of-islands/"
    }
  ]
}
```
