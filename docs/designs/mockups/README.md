# Design mockups

The four screens as first designed, before the app was built.

| File                             | Screen               | Built page                           |
| -------------------------------- | -------------------- | ------------------------------------ |
| [Main.dc.html](Main.dc.html)     | Learning map         | [MapPage](../pages/MapPage.md)       |
| [Lesson.dc.html](Lesson.dc.html) | Load balancer lesson | [LessonPage](../pages/LessonPage.md) |
| [Lab.dc.html](Lab.dc.html)       | Pastebin exercise    | [LabPage](../pages/LabPage.md)       |
| [Review.dc.html](Review.dc.html) | Review               | [ReviewPage](../pages/ReviewPage.md) |

These files are Claude Design sources. They need the Claude Design runtime (`support.js`) to run, so opening them directly in a browser does not show the finished screen. Keep them as a reference for layout and copy.

The app is the source of truth. Where the two differ, follow the code, `DESIGN.md` and the page docs. For example, the app draws the map and the lesson with three.js and saves the flashcard schedule.
