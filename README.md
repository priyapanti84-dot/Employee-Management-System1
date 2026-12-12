
# Employee-Management-System1
Developed an Employee Management System using Java, Spring Boot, MySQL, and REST APIs to manage employee records, perform CRUD operations, and retrieve employee details efficiently.

LIVE link :  https://employee-management-system-production-f44db524.up.railway.app

Employee Name Validation:

  It should not accept numbers or special characters in the Employee Name field.
  Only lowercase and uppercase alphabets should be allowed.
  It should not allow invalid characters while typing, not just after submitting the form.
  It has to be implemented using the addEventListener() method in JavaScript.
  
Employee ID:
  Employee ID should be automatically generated.
  Users should not be required to enter the Employee ID manually.
  Each employee should have a unique ID.
  
Gender:
  Gender should not be a dropdown list.
  It should be displayed using radio buttons (Male, Female, Other).
 
Department:
  Department should be a dropdown list instead of a text box.
  Options should include IT, HR, Finance, Marketing, Sales, and Administration.

Designation:
  Designation should be a dropdown list instead of a text box.
  Options should include Software Developer, Web Developer, Tester, Team Lead, Manager, and HR Executive.
  
Salary:
  Salary should be selected from a dropdown list instead of entering it manually.
  Users should only be able to select from the available salary options.
  
Email:
  Email should be validated using JavaScript.
  Invalid email formats should not be accepted.
  
 Phone Number:
  It should accept only numeric values.
  It should allow exactly 10 digits.
  Alphabets and special characters should not be allowed.
 
 Joining Date:
  Joining date should be selected using a date picker instead of a text box.
 
 Form Validation:
 All mandatory fields should be validated before submitting the form.
 Appropriate error messages should be displayed for invalid or missing information.
 
Employee Records:
  Submitted employee details should be displayed in a structured table.
  The table should display Employee ID, Employee Name, Gender, Department, Designation, Salary, Email, Phone Number, and     Joining Date.
 
 Edit and Delete:
  Users should be able to edit existing employee details.
  Users should be able to delete employee records.
  A confirmation message should appear before deleting an employee.
  
 Duplicate Validation:
  Duplicate email addresses should not be accepted.
  Every employee should have a unique Employee ID.
  
 User Interface:
 The interface should be responsive and user-friendly.
 The title Employee Management System should be displayed clearly.
 The design should be consistent across all sections.

 Login Page:
  A login page should be provided to access the Employee Management System.
  Invalid usernames or passwords should display an appropriate error message.
  1. Employee API endpoints
Base URL: http://localhost:8080/api/v1/employees
No.	HTTP Method	Endpoint	Function
1	POST	/api/v1/employees	Add employee
2	GET	/api/v1/employees	View all employees
3	GET	/api/v1/employees/{empNo}	View employee by ID
4	PUT	/api/v1/employees/{empNo}	Update employee
5	DELETE	/api/v1/employees/{empNo}	Delete employee
6	GET	/api/v1/employees/reports/prefix?letter=A	Search by name prefix
7	GET	/api/v1/employees/reports/experience?years=2	Search by experience
8	GET	/api/v1/employees/reports/salary?minSalary=20000	Search by minimum salary

 
 
<img width="1837" height="854" alt="Screenshot 2026-12-05 193226" src="https://github.com/user-attachments/assets/0afffc3d-68a4-40a7-a7f1-7ddae72e1a89" />
<img width="1899" height="868" alt="Screenshot 2026-12-05 193307" src="https://github.com/user-attachments/assets/9b016d07-7a9b-4a40-a020-cc4ca8db3ea6" />
<img width="1892" height="850" alt="Screenshot 2026-12-05 193326" src="https://github.com/user-attachments/assets/19f194fa-e7eb-4ea7-8118-77d501a14387" />
 
