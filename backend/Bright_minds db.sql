-- Oracle SQL: create a student data table with sequence and triggers

CREATE TABLE Bright_m1 (
    student_id    NUMBER(100)        PRIMARY KEY,
    Name    VARCHAR2(100)     NOT NULL,
    date_of_birth DATE,
    email         VARCHAR2(255),
    linkedIn      VARCHAR2(255),
    phone         VARCHAR2(30),
    enrollment_date DATE DEFAULT TRUNC(SYSDATE),
    major         VARCHAR2(100),
    gpa           NUMBER(3,2) DEFAULT 0 CHECK (gpa BETWEEN 0 AND 4),
    status        VARCHAR2(20) DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE','INACTIVE','GRADUATED','SUSPENDED')),
    created_ts    TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL,
    modified_ts   TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL,
    CONSTRAINT students_email_uc UNIQUE (email)
);
