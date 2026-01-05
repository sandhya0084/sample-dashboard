const express = require("express");
const router = express.Router();

/**
 * Mock data (replace with DB later)
 */
let courses = [
  { id: 1, title: "PHP Developer", videos: 24, icon: "php.png" },
  { id: 2, title: "Python Programming", videos: 236, icon: "python.png" },
  { id: 3, title: "Figma Design", videos: 87, icon: "figma.png" },
  { id: 4, title: "UI With Sketch", videos: 29, icon: "sketch.png" },
  { id: 5, title: "JavaScript", videos: 29, icon: "js.png" },
  { id: 6, title: "React", videos: 29, icon: "react.png" },
  { id: 7, title: "Nodejs", videos: 29, icon: "node.png" },
  { id: 8, title: "Angular", videos: 29, icon: "angular.png" },
];

/**
 * @route   GET /api/dashboard/courses
 * @desc    Get all courses
 */
router.get("/courses", (req, res) => {
  res.status(200).json({
    success: true,
    count: courses.length,
    data: courses,
  });
});

/**
 * @route   GET /api/dashboard/courses/:id
 * @desc    Get single course
 */
router.get("/courses/:id", (req, res) => {
  const course = courses.find(
    (c) => c.id === Number(req.params.id)
  );

  if (!course) {
    return res.status(404).json({
      success: false,
      message: "Course not found",
    });
  }

  res.status(200).json({
    success: true,
    data: course,
  });
});

/**
 * @route   POST /api/dashboard/courses
 * @desc    Add new course
 */
router.post("/courses", (req, res) => {
  const { title, videos, icon } = req.body;

  if (!title || !videos) {
    return res.status(400).json({
      success: false,
      message: "Title and videos are required",
    });
  }

  const newCourse = {
    id: courses.length + 1,
    title,
    videos,
    icon,
  };

  courses.push(newCourse);

  res.status(201).json({
    success: true,
    data: newCourse,
  });
});

/**
 * @route   PUT /api/dashboard/courses/:id
 * @desc    Update course
 */
router.put("/courses/:id", (req, res) => {
  const courseIndex = courses.findIndex(
    (c) => c.id === Number(req.params.id)
  );

  if (courseIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Course not found",
    });
  }

  courses[courseIndex] = {
    ...courses[courseIndex],
    ...req.body,
  };

  res.status(200).json({
    success: true,
    data: courses[courseIndex],
  });
});

/**
 * @route   DELETE /api/dashboard/courses/:id
 * @desc    Delete course
 */
router.delete("/courses/:id", (req, res) => {
  courses = courses.filter(
    (c) => c.id !== Number(req.params.id)
  );

  res.status(200).json({
    success: true,
    message: "Course deleted successfully",
  });
});

module.exports = router;


