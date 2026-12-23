create database sunbeam_course_management_system;
use sunbeam_course_management_system;

create table users
(
    user_id int auto_increment primary key,
    name varchar(100) not null,
    email varchar(100) not null unique,
    password varchar(255) not null,
    phone varchar(15),
    designation varchar(100),
    role enum('admin', 'coordinator', 'staff') default 'staff',
    status enum('active', 'inactive') default 'active'
);

create table courses
(
    course_id int auto_increment primary key,
    course_name varchar(150) not null,
    description text,
    start_date date not null,
    end_date date not null,
    total_planned_hours decimal(8,2) not null,
    status enum('active', 'completed', 'upcoming') default 'upcoming'
);

create table modules
(
    module_id int auto_increment primary key,
    course_id int not null,
    module_name varchar(150) not null,
    description text,
    planned_hours decimal(8,2) not null,
    status enum('active', 'completed', 'pending') default 'pending',
    foreign key (course_id) references courses(course_id)
);

create table schedules
(
    schedule_id int auto_increment primary key,
    course_id int not null,
    module_id int not null,
    staff_id int not null,
    schedule_date date not null,
    start_time time not null,
    end_time time not null,
    session_type enum('lecture', 'lab') not null default 'lecture',
    topic varchar(255),
    status enum('scheduled', 'completed', 'cancelled') default 'scheduled',
    created_by int not null,
    created_at timestamp null default current_timestamp,
    foreign key (course_id) references courses(course_id),
    foreign key (module_id) references modules(module_id),
    foreign key (staff_id) references users(user_id),
    foreign key (created_by) references users(user_id)
);

create table teaching_logs
(
    log_id int auto_increment primary key,
    schedule_id int not null unique,
    staff_id int not null,
    topics_covered text not null,
    actual_start_time time not null,
    actual_end_time time not null,
    hours_completed decimal(5,2) not null,
    remarks text,
    status enum('pending', 'approved', 'rejected') default 'pending',
    reviewed_by int,
    rejection_reason text,
    reviewed_at timestamp null,
    submitted_at timestamp null default current_timestamp,
    updated_at timestamp null default current_timestamp on update current_timestamp,
    foreign key (schedule_id) references schedules(schedule_id),
    foreign key (staff_id) references users(user_id),
    foreign key (reviewed_by) references users(user_id)
);

select* from users;