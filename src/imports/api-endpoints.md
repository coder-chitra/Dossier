. Trainee Management 
Base Path: /trainees 
Method Endpoint Description 
POST / Create a new trainee 
PUT /{id} Update trainee details 
GET /{id} Get trainee by ID 
GET /{id}/dossier Get complete trainee 
dossier 
GET / Get all trainees (paginated) 
GET /search/by-name Search trainees by name 
GET /filter/by-role Filter trainees by role track 
GET /filter/by-status Filter trainees by status 
GET /search/advanced Advanced search 
PATCH /{id}/status Change trainee status 
DELETE /{id} Soft delete trainee 
 
2. Education Management 
Base Path: /educations 
Method Endpoint Description 
POST / Add education record 
PUT /{id} Update education record 
GET /{id} Get education by ID 
GET /trainee/{traineeId} Get trainee educations 
DELETE /{id} Delete education record 
 
3. Skill Categories 
Base Path: /skill-categories 
Method Endpoint Description 
POST / Create skill category 
PUT /{id} Update skill category 
GET /{id} Get category by ID 
GET / Get all categories 
DELETE /{id} Delete skill category 
  
4. Skills Management 
Base Path: /skills 
Method Endpoint Description 
POST / Add skill 
PUT /{id} Update skill 
GET /{id} Get skill by ID 
GET /trainee/{traineeId} Get skills by trainee 
GET /trainee/{traineeId}/primary Get primary skills 
GET /trainee/{traineeId}/category/{categoryId} Get skills by category 
DELETE /{id} Delete skill 
 
5. Projects Management 
Base Path: /projects 
Method Endpoint Description 
POST / Add project 
PUT /{id} Update project 
GET /{id} Get project by ID 
GET /trainee/{traineeId} Get projects by trainee 
GET /trainee/{traineeId}/type/{type} Get projects by type 
GET /trainee/{traineeId}/recent Get recent projects 
DELETE /{id} Delete project 
 
6. Achievements Management 
Base Path: /achievements 
Method Endpoint Description 
POST / Add achievement 
PUT /{id} Update achievement 
GET /{id} Get achievement by ID 
GET /trainee/{traineeId} Get trainee achievements 
GET /trainee/{traineeId}/type/{type} Get achievements by type 
DELETE /{id} Delete achievement 
 
 
 
 
 
 
7. Volunteering Activities 
Base Path: /volunteering 
Method 
Endpoint 
POST 
Description 
/ 
PUT 
Add volunteering activity 
/{id} 
Update volunteering 
activity 
GET 
/{id} 
Get volunteering activity by 
ID 
GET 
/trainee/{traineeId} 
DELETE 
Get volunteering activities 
/{id} 
Delete volunteering activity 
8. Extracurricular Activities 
Base Path: /extracurriculars 
Method 
Endpoint 
POST 
/ 
Description 
Add extracurricular 
activity 
PUT 
/{id} 
Update extracurricular 
activity 
GET 
/{id} 
Get extracurricular 
activity by ID 
GET 
/trainee/{traineeId} 
Get extracurricular 
activities 
GET 
/trainee/{traineeId}/category/{category} Get activities by 
category 
DELETE 
/{id} 
Delete extracurricular 
activity 
9. Dossier Management 
Base Path: /dossiers 
Method 
Endpoint 
POST 
Description 
/ 
PUT 
Create dossier 
/{id} 
GET 
Update dossier 
/{id} 
GET 
Get dossier by ID 
/trainee/{traineeId} 
GET 
Get dossiers by trainee 
/trainee/{traineeId}/by
status 
GET 
/trainee/{traineeId}/latest 
Get dossiers by status 
PATCH 
Get latest dossier 
/{id}/status 
DELETE 
Change dossier status 
/{id} 
Delete dossier 