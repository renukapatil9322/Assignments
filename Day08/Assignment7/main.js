
const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();

let db;

// Database connection
async function connectDB() {
    try {
        db = await mysql.createConnection({
            port: process.env.DB_PORT,
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        console.log("Database connected");
    }
    catch (err) {
        console.log("ERROR:", err);
    }
}

// ==========================================
// 1. USERS MANAGEMENT
// ==========================================

// 1. Get all users
async function getAllUsers() {
    const [rows] = await db.execute("SELECT * FROM users");
    return rows;
}

// 2. Get user by ID
async function getUserById(userId) {
    const [rows] = await db.execute(
        "SELECT * FROM users WHERE user_id = ?",
        [userId]
    );
    return rows.length > 0 ? rows[0] : null;
}

// 3. Get user by email
async function getUserByEmail(email) {
    const [rows] = await db.execute(
        "SELECT * FROM users WHERE email = ?",
        [email]
    );
    return rows.length > 0 ? rows[0] : null;
}

// 4. Create user
async function createUser(name, email, password, phone, designation, role) {
    const [result] = await db.execute(
        `INSERT INTO users
        (name, email, password, phone, designation, role)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [name, email, password, phone, designation, role]
    );

    return result.insertId;
}

// 5. Update user
async function updateUser(userId, name, phone, designation) {
    const [result] = await db.execute(
        `UPDATE users
        SET name = ?, phone = ?, designation = ?
        WHERE user_id = ?`,
        [name, phone, designation, userId]
    );

    return result.affectedRows;
}

// 6. Update user status
async function updateUserStatus(userId, status) {
    const [result] = await db.execute(
        "UPDATE users SET status = ? WHERE user_id = ?",
        [status, userId]
    );

    return result.affectedRows;
}

// 7. Delete user
async function deleteUser(userId) {
    const [result] = await db.execute(
        "DELETE FROM users WHERE user_id = ?",
        [userId]
    );

    return result.affectedRows;
}


// ==========================================
// 2. COURSES MANAGEMENT
// ==========================================

// 1. Get all courses
async function getAllCourses() {
    const [rows] = await db.execute("SELECT * FROM courses");
    return rows;
}

// 2. Get course by ID
async function getCourseById(courseId) {
    const [rows] = await db.execute(
        "SELECT * FROM courses WHERE course_id = ?",
        [courseId]
    );

    return rows.length > 0 ? rows[0] : null;
}

// 3. Create course
async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    const [result] = await db.execute(
        `INSERT INTO courses
        (course_name, description, start_date, end_date, total_planned_hours)
        VALUES (?, ?, ?, ?, ?)`,
        [courseName, description, startDate, endDate, totalPlannedHours]
    );

    return result.insertId;
}

// 4. Update course
async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    const [result] = await db.execute(
        `UPDATE courses
        SET course_name = ?, description = ?, start_date = ?,
        end_date = ?, total_planned_hours = ?
        WHERE course_id = ?`,
        [courseName, description, startDate, endDate, totalPlannedHours, courseId]
    );

    return result.affectedRows;
}

// 5. Update course status
async function updateCourseStatus(courseId, status) {
    const [result] = await db.execute(
        "UPDATE courses SET status = ? WHERE course_id = ?",
        [status, courseId]
    );

    return result.affectedRows;
}

// 6. Delete course
async function deleteCourse(courseId) {
    const [result] = await db.execute(
        "DELETE FROM courses WHERE course_id = ?",
        [courseId]
    );

    return result.affectedRows;
}

// 7. Get courses by status
async function getCoursesByStatus(status) {
    const [rows] = await db.execute(
        "SELECT * FROM courses WHERE status = ?",
        [status]
    );

    return rows;
}


// ==========================================
// 3. MODULES MANAGEMENT
// ==========================================

// 1. Get all modules
async function getAllModules() {
    const [rows] = await db.execute("SELECT * FROM modules");
    return rows;
}

// 2. Get module by ID
async function getModuleById(moduleId) {
    const [rows] = await db.execute(
        "SELECT * FROM modules WHERE module_id = ?",
        [moduleId]
    );

    return rows.length > 0 ? rows[0] : null;
}

// 3. Get modules by course
async function getModulesByCourse(courseId) {
    const [rows] = await db.execute(
        "SELECT * FROM modules WHERE course_id = ?",
        [courseId]
    );

    return rows;
}

// 4. Create module
async function createModule(courseId, moduleName, description, plannedHours) {
    const [result] = await db.execute(
        `INSERT INTO modules
        (course_id, module_name, description, planned_hours)
        VALUES (?, ?, ?, ?)`,
        [courseId, moduleName, description, plannedHours]
    );

    return result.insertId;
}

// 5. Update module
async function updateModule(moduleId, moduleName, description, plannedHours) {
    const [result] = await db.execute(
        `UPDATE modules
        SET module_name = ?, description = ?, planned_hours = ?
        WHERE module_id = ?`,
        [moduleName, description, plannedHours, moduleId]
    );

    return result.affectedRows;
}

// 6. Update module status
async function updateModuleStatus(moduleId, status) {
    const [result] = await db.execute(
        "UPDATE modules SET status = ? WHERE module_id = ?",
        [status, moduleId]
    );

    return result.affectedRows;
}

// 7. Delete module
async function deleteModule(moduleId) {
    const [result] = await db.execute(
        "DELETE FROM modules WHERE module_id = ?",
        [moduleId]
    );

    return result.affectedRows;
}


// ==========================================
// MAIN FUNCTION
// ==========================================

async function main() {
    try {
        await connectDB();

        // Example: Display all users
        const users = await getAllUsers();
        console.log("All Users:");
        console.log(users);

        // Example: Display all courses
        const courses = await getAllCourses();
        console.log("All Courses:");
        console.log(courses);

        // Example: Display all modules
        const modules = await getAllModules();
        console.log("All Modules:");
        console.log(modules);

    }
    catch (err) {
        console.log("ERROR:", err);
    }
    finally {
        if (db) {
            await db.end();
            console.log("Database connection closed");
        }
    }
}

main();
