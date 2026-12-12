# PeopleFlow — Employee Management System Pro

## Requirements
- Java 21
- Maven 3.9+ (or use the Maven wrapper if you add one)

## Run
From this folder (`employee-management-system`):

```bash
mvn spring-boot:run
```

Open http://localhost:8080. You will be redirected to the admin login page.

## Default admin login
- Username: `admin`
- Password: `Admin@123`

The defaults are `admin` / `Admin@123`. These can be overridden with the `ADMIN_USERNAME` and `ADMIN_PASSWORD` environment variables. If login keeps failing, stop the running application, extract this corrected ZIP into a new folder, open that folder in your IDE, and run the application from there; do not keep running an older extracted copy. Restart after changing credentials.

## Employee form rules
- Employee name: English letters and spaces only.
- Joining date: today or an earlier date.
- Gender: choose Male, Female, or Other.
- Salary: choose one of the predefined salary bands in the dropdown.

The same validations are applied by the backend, not only by the browser.

## Employee record storage
Employee data is stored in a file-based H2 database at `./data/employeedb` (relative to the folder from which the application is started). It persists after the application is stopped and restarted. Keep the `data` folder when moving or backing up the project; deleting it removes the saved employee records.

Existing employee-management API and CRUD/report features are retained. Login uses a Spring Security session.


 <img width="602" height="320" alt="Screenshot 2026-12-12 092453" src="https://github.com/user-attachments/assets/3f44c355-2edc-4fa2-b66a-115b9f05297d" />



