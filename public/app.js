(function () {
    const STORAGE_KEY = "growthloop_app_state_v1";

    const courseCatalog = [
        {
            id: 1,
            title: "Generative AI Master Program",
            description: "Build practical AI products with prompt engineering, RAG pipelines, agent workflows, and deployment-ready evaluation patterns.",
            category: "ai",
            difficulty: "Intermediate",
            rating: 4.9,
            students: "86k+",
            price: 299,
            priceText: "$299",
            oldPriceText: "$599",
            discount: "50% OFF",
            icon: "fa-brain",
            instName: "Dr. Sarah Jenkins",
            instTitle: "Former Principal Engineer, Google AI",
            instIcon: "fa-user-gear",
            outcomes: [
                "Design prompt pipelines for real-world AI assistants.",
                "Build retrieval augmented generation systems with vector search.",
                "Ship multi-step agent flows with evaluation and guardrails.",
                "Deploy AI-backed apps with secure data and feedback loops."
            ],
            requirements: [
                "Comfort with Python or JavaScript fundamentals.",
                "Basic API and JSON knowledge.",
                "No prior LLM experience required."
            ],
            reviews: [
                {
                    author: "Arjun P.",
                    role: "SDE2 at Microsoft",
                    date: "2 weeks ago",
                    rating: 5,
                    text: "The live labs made RAG finally click. I used the exact retrieval design from the course at work."
                },
                {
                    author: "Nadia R.",
                    role: "ML Engineer",
                    date: "1 month ago",
                    rating: 5,
                    text: "Clear explanations, practical assignments, and strong mentor support throughout the cohort."
                }
            ],
            modules: [
                {
                    title: "AI Foundations",
                    lessons: [
                        { id: "1-1", title: "How Modern LLM Apps Work", duration: "12:45" },
                        { id: "1-2", title: "Prompt Design Patterns", duration: "18:10" }
                    ]
                },
                {
                    title: "RAG and Retrieval",
                    lessons: [
                        { id: "2-1", title: "Chunking and Embeddings", duration: "16:25" },
                        { id: "2-2", title: "Vector Search Pipelines", duration: "19:05" }
                    ]
                },
                {
                    title: "Agents in Production",
                    lessons: [
                        { id: "3-1", title: "Tool Calling and Planning", duration: "17:20" },
                        { id: "3-2", title: "Evaluation and Guardrails", duration: "14:50" }
                    ]
                }
            ],
            transcript: [
                { time: "00:10", text: "Large language model apps combine model output, application logic, and user context." },
                { time: "01:02", text: "A strong AI product is less about the model alone and more about the workflow around it." },
                { time: "02:11", text: "Prompt templates help you keep system behavior stable across repeated tasks." }
            ],
            quizzes: [
                {
                    question: "What is the main purpose of retrieval in a RAG system?",
                    options: [
                        "To compress the model weights",
                        "To provide relevant external context before generation",
                        "To replace prompting completely",
                        "To remove the need for evaluation"
                    ],
                    correct: 1
                },
                {
                    question: "Which practice improves production safety for AI apps?",
                    options: [
                        "Skipping output checks",
                        "Increasing token count only",
                        "Adding evaluation and guardrails",
                        "Hiding prompts from users"
                    ],
                    correct: 2
                }
            ],
            assignments: [
                {
                    title: "Build a Support Copilot",
                    desc: "Create a retrieval-backed assistant that answers support questions from product docs.",
                    due: "Sunday, 11:59 PM",
                    status: "pending"
                },
                {
                    title: "Agent Evaluation Report",
                    desc: "Measure response quality across 10 prompts and summarize failure cases.",
                    due: "Next Wednesday, 6:00 PM",
                    status: "submitted"
                }
            ],
            resources: [
                { name: "Prompt Design Checklist", type: "PDF", size: "1.2 MB" },
                { name: "RAG Architecture Slides", type: "Slides", size: "5.4 MB" },
                { name: "Evaluation Dataset", type: "ZIP", size: "18 MB" }
            ]
        },
        {
            id: 2,
            title: "Full Stack Web Engineering Path",
            description: "Master frontend architecture, APIs, auth, deployment, and performance with a project-driven full stack path.",
            category: "web",
            difficulty: "Beginner",
            rating: 4.8,
            students: "112k+",
            price: 0,
            priceText: "Free",
            oldPriceText: "",
            discount: "",
            icon: "fa-code",
            instName: "Elena Rostova",
            instTitle: "Principal Cloud Architect, AWS",
            instIcon: "fa-user-shield",
            outcomes: [
                "Build responsive interfaces with semantic HTML, CSS, and JavaScript.",
                "Create backend APIs and connect them to frontend experiences.",
                "Implement auth, dashboards, and deployment workflows.",
                "Optimize app performance and delivery for production."
            ],
            requirements: [
                "Basic computer literacy.",
                "A willingness to build and debug real projects."
            ],
            reviews: [
                {
                    author: "Sarah K.",
                    role: "Frontend Lead",
                    date: "3 days ago",
                    rating: 5,
                    text: "The project flow from landing page to app deployment was exactly what I needed."
                }
            ],
            modules: [
                {
                    title: "Frontend Core",
                    lessons: [
                        { id: "1-1", title: "Semantic HTML and Layouts", duration: "11:30" },
                        { id: "1-2", title: "Responsive CSS Systems", duration: "15:40" }
                    ]
                },
                {
                    title: "Application Logic",
                    lessons: [
                        { id: "2-1", title: "State and Routing Basics", duration: "13:55" },
                        { id: "2-2", title: "Auth and Local Storage", duration: "12:25" }
                    ]
                }
            ],
            transcript: [
                { time: "00:08", text: "A production web app needs structure, state, and a clear navigation model." },
                { time: "01:33", text: "Reusable patterns matter more than one-off pages once the product grows." }
            ],
            quizzes: [
                {
                    question: "Which browser API is commonly used to persist simple client-side state?",
                    options: ["WebGL", "localStorage", "Pointer Lock", "Notification"],
                    correct: 1
                }
            ],
            assignments: [
                {
                    title: "Portfolio Landing Page",
                    desc: "Create a responsive landing page with a CTA and feature section.",
                    due: "Friday, 9:00 PM",
                    status: "pending"
                }
            ],
            resources: [
                { name: "Responsive Layout Cheatsheet", type: "PDF", size: "900 KB" },
                { name: "REST API Template", type: "ZIP", size: "3.1 MB" }
            ]
        },
        {
            id: 3,
            title: "Data Structures and Algorithms Interview Track",
            description: "Practice arrays, trees, graphs, and dynamic programming with interview-focused problem solving.",
            category: "cs",
            difficulty: "Intermediate",
            rating: 4.7,
            students: "154k+",
            price: 149,
            priceText: "$149",
            oldPriceText: "$249",
            discount: "40% OFF",
            icon: "fa-diagram-project",
            instName: "Prof. Robert Miller",
            instTitle: "Head of CS, Academic Hybrid Institute",
            instIcon: "fa-user-doctor",
            outcomes: [
                "Strengthen problem solving under interview constraints.",
                "Recognize common patterns across DSA topics.",
                "Explain time and space tradeoffs clearly."
            ],
            requirements: [
                "Intro programming knowledge in any language."
            ],
            reviews: [
                {
                    author: "Neeraj T.",
                    role: "Backend Developer",
                    date: "5 days ago",
                    rating: 5,
                    text: "The structured progression from basics to graphs made interview prep much less random."
                }
            ],
            modules: [
                {
                    title: "Arrays and Strings",
                    lessons: [
                        { id: "1-1", title: "Two Pointer Patterns", duration: "14:00" },
                        { id: "1-2", title: "Sliding Window Basics", duration: "13:10" }
                    ]
                },
                {
                    title: "Trees and Graphs",
                    lessons: [
                        { id: "2-1", title: "Binary Trees and DFS", duration: "18:35" },
                        { id: "2-2", title: "Graph Traversal Strategy", duration: "17:05" }
                    ]
                }
            ],
            transcript: [
                { time: "00:14", text: "Interview preparation becomes easier when you group problems by pattern, not by platform." }
            ],
            quizzes: [
                {
                    question: "Which traversal uses a queue?",
                    options: ["DFS", "Binary Search", "BFS", "Backtracking"],
                    correct: 2
                }
            ],
            assignments: [
                {
                    title: "Pattern Drill Set",
                    desc: "Solve 8 interview problems using two pointers, BFS, and DP.",
                    due: "Saturday, 5:00 PM",
                    status: "pending"
                }
            ],
            resources: [
                { name: "Pattern Summary Notes", type: "PDF", size: "1.8 MB" }
            ]
        },
        {
            id: 4,
            title: "Applied Data Science Bootcamp",
            description: "Learn analysis, visualization, experimentation, and predictive modeling through hands-on notebooks and case studies.",
            category: "data",
            difficulty: "Advanced",
            rating: 4.6,
            students: "47k+",
            price: 199,
            priceText: "$199",
            oldPriceText: "$349",
            discount: "43% OFF",
            icon: "fa-chart-line",
            instName: "David Chen",
            instTitle: "Core Dev, PyTorch and ML Advisor",
            instIcon: "fa-user-astronaut",
            outcomes: [
                "Explore and clean real-world datasets.",
                "Train and evaluate baseline predictive models.",
                "Communicate analysis through clear visual stories."
            ],
            requirements: [
                "Basic Python familiarity.",
                "Comfort with spreadsheets or tabular data."
            ],
            reviews: [
                {
                    author: "Priya L.",
                    role: "Analyst",
                    date: "2 months ago",
                    rating: 4,
                    text: "Excellent practical case studies and a strong introduction to modeling tradeoffs."
                }
            ],
            modules: [
                {
                    title: "Analysis Workflow",
                    lessons: [
                        { id: "1-1", title: "Cleaning Messy Data", duration: "16:40" },
                        { id: "1-2", title: "Visualization Storytelling", duration: "15:10" }
                    ]
                }
            ],
            transcript: [
                { time: "00:22", text: "A good analysis starts with a sharp question and reliable data cleaning steps." }
            ],
            quizzes: [
                {
                    question: "What should you usually do before training a model?",
                    options: ["Ignore nulls", "Inspect and clean the data", "Increase random seed count", "Remove all features"],
                    correct: 1
                }
            ],
            assignments: [
                {
                    title: "Customer Churn Notebook",
                    desc: "Analyze churn signals and submit a short recommendation report.",
                    due: "Monday, 8:00 PM",
                    status: "pending"
                }
            ],
            resources: [
                { name: "Exploratory Analysis Notebook", type: "Notebook", size: "2.4 MB" }
            ]
        }
    ];

    const defaultDiscussions = {
        1: [
            {
                id: 1,
                author: "Aarav S.",
                title: "When should I use RAG vs fine-tuning?",
                body: "I understand both improve domain quality, but where do you usually draw the line?",
                time: "3 hours ago",
                replies: [
                    {
                        author: "Tutor Bot",
                        text: "Use RAG when facts change often and must stay grounded in fresh content. Fine-tune when behavior or style needs to shift consistently."
                    }
                ]
            }
        ]
    };

    function clone(value) {
        return JSON.parse(JSON.stringify(value));
    }

    function createDefaultState() {
        return {
            session: null,
            enrollments: [],
            completedLessons: {},
            courseNotes: {},
            discussions: clone(defaultDiscussions)
        };
    }

    function loadState() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) {
                return createDefaultState();
            }
            const parsed = JSON.parse(raw);
            return {
                ...createDefaultState(),
                ...parsed,
                discussions: {
                    ...clone(defaultDiscussions),
                    ...(parsed.discussions || {})
                }
            };
        } catch (error) {
            console.error("Failed to load Growth Loop state", error);
            return createDefaultState();
        }
    }

    let state = loadState();

    function saveState() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }

    function getCourses() {
        return courseCatalog.map(clone);
    }

    function getCourseById(id) {
        const course = courseCatalog.find(function (item) {
            return item.id === Number(id);
        });
        return course ? clone(course) : null;
    }

    function getSession() {
        return state.session ? clone(state.session) : null;
    }

    function setSession(session) {
        state.session = session ? clone(session) : null;
        saveState();
        return getSession();
    }

    function signIn(payload) {
        const role = payload.role || "student";
        const user = {
            mode: payload.mode || "signin",
            role: role,
            name: payload.name || (role === "instructor" ? "Instructor Account" : "Learner Account"),
            email: payload.email || "user@growthloop.app"
        };
        setSession(user);
        return user;
    }

    function signOut() {
        state.session = null;
        saveState();
    }

    function enrollInCourse(courseId) {
        const id = Number(courseId);
        if (!state.enrollments.includes(id)) {
            state.enrollments.push(id);
            saveState();
        }
    }

    function isEnrolled(courseId) {
        return state.enrollments.includes(Number(courseId));
    }

    function getEnrolledCourses() {
        return state.enrollments
            .map(function (id) {
                return getCourseById(id);
            })
            .filter(Boolean);
    }

    function setLessonCompleted(courseId, lessonId, completed) {
        const key = String(courseId);
        if (!state.completedLessons[key]) {
            state.completedLessons[key] = {};
        }
        state.completedLessons[key][lessonId] = Boolean(completed);
        saveState();
    }

    function getCompletedLessons(courseId) {
        return clone(state.completedLessons[String(courseId)] || {});
    }

    function getCompletionPercent(courseId) {
        const course = getCourseById(courseId);
        if (!course) {
            return 0;
        }
        let total = 0;
        let completed = 0;
        const done = getCompletedLessons(courseId);
        course.modules.forEach(function (module) {
            module.lessons.forEach(function (lesson) {
                total += 1;
                if (done[lesson.id]) {
                    completed += 1;
                }
            });
        });
        return total ? Math.round((completed / total) * 100) : 0;
    }

    function setCourseNote(courseId, note) {
        state.courseNotes[String(courseId)] = note;
        saveState();
    }

    function getCourseNote(courseId) {
        return state.courseNotes[String(courseId)] || "";
    }

    function getDiscussions(courseId) {
        const key = String(courseId);
        if (!state.discussions[key]) {
            state.discussions[key] = [];
            saveState();
        }
        return clone(state.discussions[key]);
    }

    function setDiscussions(courseId, discussions) {
        state.discussions[String(courseId)] = clone(discussions);
        saveState();
    }

    function isDashboardPage() {
        return window.location.pathname.indexOf("/dashboard/") !== -1;
    }

    function rootPath(page) {
        return isDashboardPage() ? "../" + page : page;
    }

    function dashboardPath(page) {
        return isDashboardPage() ? page : "dashboard/" + page;
    }

    function authUrl(mode) {
        return rootPath("auth.html") + "?mode=" + encodeURIComponent(mode || "signin");
    }

    function detailUrl(courseId) {
        return rootPath("detail.html") + "?id=" + encodeURIComponent(courseId);
    }

    function learnUrl(courseId) {
        return rootPath("learn.html") + "?id=" + encodeURIComponent(courseId);
    }

    function exploreUrl(query) {
        if (!query) {
            return rootPath("explore.html");
        }
        return rootPath("explore.html") + "?q=" + encodeURIComponent(query);
    }

    function dashboardUrl(role) {
        if (role === "instructor") {
            return dashboardPath("instructor.html");
        }
        if (role === "admin") {
            return dashboardPath("admin.html");
        }
        return dashboardPath("student.html");
    }

    function resolveDashboardForSession() {
        return dashboardUrl((state.session && state.session.role) || "student");
    }

    function navigateTo(url) {
        window.location.href = url;
    }

    function escapeHtml(text) {
        const div = document.createElement("div");
        div.textContent = text == null ? "" : String(text);
        return div.innerHTML;
    }

    function getFeaturedCourses(limit) {
        return getCourses().slice(0, limit || 3);
    }

    window.GrowthLoopApp = {
        authUrl: authUrl,
        createDefaultState: createDefaultState,
        dashboardUrl: dashboardUrl,
        detailUrl: detailUrl,
        enrollInCourse: enrollInCourse,
        escapeHtml: escapeHtml,
        exploreUrl: exploreUrl,
        getCompletedLessons: getCompletedLessons,
        getCompletionPercent: getCompletionPercent,
        getCourseById: getCourseById,
        getCourseNote: getCourseNote,
        getCourses: getCourses,
        getDiscussions: getDiscussions,
        getEnrolledCourses: getEnrolledCourses,
        getFeaturedCourses: getFeaturedCourses,
        getSession: getSession,
        isDashboardPage: isDashboardPage,
        isEnrolled: isEnrolled,
        learnUrl: learnUrl,
        navigateTo: navigateTo,
        resolveDashboardForSession: resolveDashboardForSession,
        rootPath: rootPath,
        setCourseNote: setCourseNote,
        setDiscussions: setDiscussions,
        setLessonCompleted: setLessonCompleted,
        setSession: setSession,
        signIn: signIn,
        signOut: signOut
    };
})();
