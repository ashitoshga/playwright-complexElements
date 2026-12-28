# 360° Automation Testing Learning Roadmap

## 🎯 Recommended Practice Project: Swagger Petstore API + Web UI

**Why Petstore?**
- **Public REST API** with Swagger documentation (live endpoint)
- **Web UI** with interactive Swagger UI interface
- **Realistic CRUD operations** on data (Create, Read, Update, Delete pets)
- **Database-like persistence** (simulates backend DB operations)
- **No authentication required** (easier to start)
- **Perfect for end-to-end testing** (UI + API + Performance)

**API Endpoint:** `https://petstore.swagger.io/v2`  
**Swagger UI:** `https://petstore.swagger.io/`

---

## 📋 Phase Breakdown & Tasks

### **PHASE 1: Foundation - UI Automation with Playwright (Weeks 1-2)**

#### Task 1.1: Explore Petstore UI & Build Page Objects
**Objective:** Learn POM (Page Object Model) pattern with TypeScript

**What to do:**
1. Navigate to Swagger Petstore UI
2. Create PageObject for:
   - Pet search form
   - Pet details display
   - Add to cart functionality
3. Write 3 test cases:
   - Search pet by status
   - Verify pet details
   - Add pet to cart

**Database Concept to Learn:**
- How UI actions map to database operations
- Understanding data persistence vs. in-memory storage
- **SQL Query Example:**
  ```sql
  SELECT * FROM pets WHERE status = 'available' ORDER BY id DESC;
  SELECT pet_name, pet_id, status FROM pets WHERE pet_id = 1;
  UPDATE pets SET status = 'sold' WHERE pet_id = 1;
  ```

**Key Concepts After Task:**
- ✅ Page Object Model (POM)
- ✅ TypeScript Interfaces for page elements
- ✅ Async/await in Playwright
- ✅ Selectors (CSS, XPath)
- ✅ Basic assertions

---

#### Task 1.2: Implement Fixtures & Test Hooks
**Objective:** Setup Playwright fixtures and test hooks for code reusability

**What to do:**
1. Create custom fixture for authenticated page
2. Setup `beforeEach` and `afterEach` hooks
3. Implement test data cleanup
4. Add screenshot/video on failure

**Key Concepts After Task:**
- ✅ Playwright Fixtures
- ✅ Test hooks (setup/teardown)
- ✅ Test data management
- ✅ Debugging in Playwright

---

### **PHASE 2: API Testing (Weeks 3-4)**

#### Task 2.1: API Automation with Playwright API Client
**Objective:** Learn REST API testing without external tools

**What to do:**
1. Create API helper class using Playwright's `APIRequestContext`
2. Implement CRUD operations for pets:
   - GET /pet/{petId}
   - POST /pet (add new pet)
   - PUT /pet (update pet)
   - DELETE /pet/{petId}
3. Test different response statuses (200, 400, 404)

**Sample API Test Structure:**
```typescript
// Example API calls matching DB operations
const newPet = {
  id: 999,
  name: "TestDog",
  status: "available",
  photoUrls: ["https://example.com/dog.jpg"]
};

// CREATE: POST /pet
const response = await apiContext.post('/v2/pet', { data: newPet });
// Maps to: INSERT INTO pets (id, name, status, photoUrls) VALUES (...)

// READ: GET /pet/{petId}
const pet = await apiContext.get(`/v2/pet/${petId}`);
// Maps to: SELECT * FROM pets WHERE id = {petId}

// UPDATE: PUT /pet
await apiContext.put('/v2/pet', { data: updatedPet });
// Maps to: UPDATE pets SET name=?, status=? WHERE id=?

// DELETE: DELETE /pet/{petId}
await apiContext.delete(`/v2/pet/${petId}`);
// Maps to: DELETE FROM pets WHERE id={petId}
```

**Database Queries to Write:**
```sql
-- Insert new pet (API CREATE)
INSERT INTO pets (id, name, status, created_at) 
VALUES (999, 'TestDog', 'available', NOW());

-- Fetch pet details (API READ)
SELECT id, name, status, photoUrls, created_at 
FROM pets WHERE id = 999;

-- Update pet (API UPDATE)
UPDATE pets 
SET status = 'sold', updated_at = NOW() 
WHERE id = 999;

-- Delete pet (API DELETE)
DELETE FROM pets WHERE id = 999;

-- Verify data consistency
SELECT COUNT(*) as total_pets FROM pets WHERE status = 'available';
```

**Key Concepts After Task:**
- ✅ REST API methods (GET, POST, PUT, DELETE)
- ✅ HTTP status codes & error handling
- ✅ Request/response validation
- ✅ JSON schema validation
- ✅ API vs Database data consistency

---

#### Task 2.2: Hybrid Testing (UI + API)
**Objective:** Combine UI and API tests for end-to-end scenarios

**What to do:**
1. Test scenario: "Create pet via API, then verify on UI"
2. Test scenario: "Update via UI, verify via API"
3. Add database assertions to validate data actually persisted

**Example Flow:**
```
API: Create pet → DB: Verify INSERT worked → UI: Check display
UI: Update pet → DB: Verify UPDATE worked → API: Validate response
```

**Key Concepts After Task:**
- ✅ Test data dependency management
- ✅ API response assertion
- ✅ Database assertion in tests
- ✅ End-to-end testing patterns

---

### **PHASE 3: Database Operations (Week 5)**

#### Task 3.1: Direct Database Testing
**Objective:** Learn to query & assert database state in tests

**What to do:**
1. Setup local PostgreSQL/MySQL with Petstore data
2. Create DatabaseHelper class with methods:
   - `getPetById(id)`
   - `getPetsByStatus(status)`
   - `updatePetStatus(id, status)`
   - `verifyDataIntegrity()`

**Database Helper Code Template:**
```typescript
// database.helper.ts
import { Client } from 'pg'; // PostgreSQL

export class DatabaseHelper {
  private client: Client;

  async connect() {
    this.client = new Client({
      host: 'localhost',
      port: 5432,
      database: 'petstore_db',
      user: 'postgres',
      password: 'password'
    });
    await this.client.connect();
  }

  // READ: Fetch pet
  async getPetById(petId: number) {
    const result = await this.client.query(
      'SELECT * FROM pets WHERE id = $1',
      [petId]
    );
    return result.rows[0];
  }

  // UPDATE: Change status
  async updatePetStatus(petId: number, status: string) {
    await this.client.query(
      'UPDATE pets SET status = $1, updated_at = NOW() WHERE id = $2',
      [status, petId]
    );
  }

  // CREATE: Insert new pet
  async createPet(petData: any) {
    const result = await this.client.query(
      `INSERT INTO pets (name, status, photo_urls) 
       VALUES ($1, $2, $3) RETURNING id`,
      [petData.name, petData.status, petData.photoUrls]
    );
    return result.rows[0].id;
  }

  // DELETE: Remove pet
  async deletePet(petId: number) {
    await this.client.query(
      'DELETE FROM pets WHERE id = $1',
      [petId]
    );
  }

  // VERIFY: Check data consistency
  async verifyDataIntegrity() {
    const result = await this.client.query(
      `SELECT COUNT(*) as total, 
              COUNT(CASE WHEN status='available' THEN 1 END) as available
       FROM pets`
    );
    return result.rows[0];
  }

  async disconnect() {
    await this.client.end();
  }
}
```

**Test with Database Assertions:**
```typescript
test('Create pet via API and verify in database', async ({ request }) => {
  const db = new DatabaseHelper();
  await db.connect();

  // Step 1: API call
  const response = await request.post('/v2/pet', {
    data: { id: 999, name: 'FluffyDog', status: 'available' }
  });
  expect(response.status()).toBe(200);

  // Step 2: Database assertion
  const petFromDb = await db.getPetById(999);
  expect(petFromDb.name).toBe('FluffyDog');
  expect(petFromDb.status).toBe('available');

  // Step 3: Cleanup
  await db.deletePet(999);
  await db.disconnect();
});
```

**Key Concepts After Task:**
- ✅ Database connections in tests
- ✅ SQL query execution from test code
- ✅ Data assertion & validation
- ✅ Test data cleanup strategies

---

### **PHASE 4: Performance Testing with JMeter (Weeks 6-7)**

#### Task 4.1: API Load Testing
**Objective:** Learn JMeter for performance testing

**What to do:**
1. Create JMeter test plan for Petstore API:
   - GET /pet/{petId} (20 concurrent users, 10 sec ramp-up)
   - POST /pet (10 concurrent users)
   - PUT /pet (5 concurrent users)
2. Configure assertions:
   - Response time < 500ms
   - Success rate > 95%
3. Generate HTML report

**JMeter Test Plan Structure:**
```
Test Plan
├── Thread Group (20 users, 10s ramp-up, 5 min duration)
├── HTTP Request (GET /v2/pet/1)
├── HTTP Request (POST /v2/pet)
├── Response Assertion (check 200 status)
├── Response Time Assertion (<500ms)
└── Summary Report Listener
```

**Performance Metrics to Track:**
```
- Average Response Time (target: < 500ms)
- 95th Percentile (p95: < 1000ms)
- Throughput (requests/min)
- Error Rate (target: < 5%)
- Database Query time impact
```

**Database Performance Check:**
```sql
-- Check slow queries
SELECT query, mean_exec_time, calls 
FROM pg_stat_statements 
ORDER BY mean_exec_time DESC 
LIMIT 10;

-- Monitor active queries during load test
SELECT pid, query, query_start 
FROM pg_stat_activity 
WHERE state = 'active';

-- Check index effectiveness
SELECT indexname, idx_scan, idx_tup_read, idx_tup_fetch 
FROM pg_stat_user_indexes 
WHERE schemaname = 'public';
```

**Key Concepts After Task:**
- ✅ JMeter basics (Thread Groups, HTTP Samplers)
- ✅ Load testing configuration
- ✅ Performance assertions
- ✅ Report generation
- ✅ Database impact on performance

---

#### Task 4.2: Spike & Stress Testing
**Objective:** Test API behavior under extreme conditions

**What to do:**
1. Spike test: Sudden jump from 0 → 100 users
2. Stress test: Gradual increase until breaking point
3. Monitor database connections & locks

**Database Monitoring During Tests:**
```sql
-- Check connection count
SELECT count(*) FROM pg_stat_activity;

-- Check for table locks
SELECT relation::regclass, mode, locked 
FROM pg_locks 
WHERE NOT granted;

-- Monitor memory usage
SELECT datname, pg_database_size(datname) as size 
FROM pg_database 
ORDER BY size DESC;
```

**Key Concepts After Task:**
- ✅ Spike vs stress testing
- ✅ Capacity planning
- ✅ Database bottleneck identification
- ✅ Performance optimization

---

### **PHASE 5: CI/CD Pipeline with Jenkins (Weeks 8-9)**

#### Task 5.1: Setup Jenkins Pipeline
**Objective:** Automate test execution in CI/CD

**What to do:**
1. Create Jenkinsfile with stages:
   - Checkout code
   - Install dependencies
   - Run unit tests
   - Run API tests
   - Run UI tests
   - Run JMeter tests
   - Generate reports
   - Database cleanup

**Example Jenkinsfile:**
```groovy
pipeline {
    agent any
    
    environment {
        DB_HOST = 'localhost'
        DB_USER = 'postgres'
        DB_PASSWORD = credentials('db-password')
        PETSTORE_URL = 'https://petstore.swagger.io'
    }
    
    stages {
        stage('Setup') {
            steps {
                echo '🔧 Installing dependencies...'
                sh 'npm install'
            }
        }
        
        stage('Database Setup') {
            steps {
                echo '📊 Setting up test database...'
                sh '''
                    psql -U postgres -c "CREATE DATABASE petstore_test;"
                    psql -U postgres -d petstore_test -f ./db/schema.sql
                    psql -U postgres -d petstore_test -f ./db/seed-data.sql
                '''
            }
        }
        
        stage('UI Tests') {
            steps {
                echo '🎭 Running UI tests...'
                sh 'npx playwright test tests/ui/**'
            }
        }
        
        stage('API Tests') {
            steps {
                echo '🔌 Running API tests...'
                sh 'npx playwright test tests/api/**'
            }
        }
        
        stage('API Performance Tests') {
            steps {
                echo '⚡ Running JMeter performance tests...'
                sh '''
                    jmeter -n -t tests/performance/petstore.jmx \
                           -l results/jmeter.jtl \
                           -j results/jmeter.log
                '''
            }
        }
        
        stage('Database Verification') {
            steps {
                echo '✅ Verifying data integrity...'
                sh '''
                    psql -U postgres -d petstore_test << EOF
                    SELECT * FROM pg_stat_statements ORDER BY mean_exec_time DESC LIMIT 5;
                    SELECT COUNT(*) FROM pets;
                    EOF
                '''
            }
        }
        
        stage('Generate Reports') {
            steps {
                echo '📈 Generating test reports...'
                sh 'npx playwright show-report'
            }
        }
        
        stage('Cleanup') {
            steps {
                echo '🧹 Cleaning up test data...'
                sh '''
                    psql -U postgres -c "DROP DATABASE IF EXISTS petstore_test;"
                '''
            }
        }
    }
    
    post {
        always {
            // Archive test results
            junit 'results/**/*.xml'
            publishHTML([
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright Test Report'
            ])
        }
        failure {
            echo '❌ Pipeline failed - check logs'
        }
    }
}
```

**Key Concepts After Task:**
- ✅ Pipeline as Code (Jenkinsfile)
- ✅ CI/CD stages & triggers
- ✅ Test result reporting
- ✅ Database automation in CI/CD
- ✅ Artifact archiving

---

#### Task 5.2: Advanced CI/CD Features
**Objective:** Add quality gates and notifications

**What to do:**
1. Add code quality checks (SonarQube)
2. Add test coverage thresholds
3. Slack/email notifications
4. Performance baseline comparison
5. Automatic rollback on test failures

**Performance Baseline Tracking:**
```sql
-- Store baseline metrics
CREATE TABLE perf_baselines (
    id SERIAL PRIMARY KEY,
    test_name VARCHAR(255),
    avg_response_time DECIMAL(10, 2),
    p95_response_time DECIMAL(10, 2),
    throughput INT,
    test_date TIMESTAMP,
    jenkins_build_id INT
);

-- Query to compare current vs baseline
SELECT 
    baseline.test_name,
    baseline.avg_response_time as baseline_avg,
    current.avg_response_time as current_avg,
    ROUND(((current.avg_response_time - baseline.avg_response_time) / 
           baseline.avg_response_time * 100), 2) as pct_change
FROM perf_baselines baseline
JOIN perf_baselines current 
    ON baseline.test_name = current.test_name
WHERE baseline.test_date = (SELECT MAX(test_date) FROM perf_baselines)
    AND current.test_date > baseline.test_date
ORDER BY pct_change DESC;
```

**Key Concepts After Task:**
- ✅ Quality gates
- ✅ Performance regression detection
- ✅ Notifications & alerts
- ✅ Metrics tracking

---

### **PHASE 6: Integration & Advanced Scenarios (Weeks 10-12)**

#### Task 6.1: Complete End-to-End Workflow
**Objective:** Combine all testing domains in realistic scenarios

**Scenario 1: Pet Adoption Workflow**
```
1. UI: Browse available pets
2. API: Add pet to cart
3. DB: Verify cart entry created
4. API: Checkout (process payment)
5. DB: Verify inventory reduced
6. Performance: Load test checkout under 100 users
7. CI/CD: Automated nightly run
```

**Scenario 2: Inventory Management**
```
1. API: Create new pet (POST /pet)
2. DB: Query INSERT, verify constraints
3. UI: Display in catalog
4. Performance: Load test search with 1000+ pets
5. API: Bulk update status (PUT /pet)
6. DB: Transaction rollback test
7. CI/CD: Validate data consistency
```

#### Task 6.2: Data-Driven Testing
**Objective:** Test with multiple data sets

**Example:**
```typescript
// Read test data from CSV/JSON
const testData = [
  { petId: 1, name: "Fluffy", status: "available" },
  { petId: 2, name: "Buddy", status: "sold" },
  { petId: 3, name: "Max", status: "pending" }
];

for (const pet of testData) {
  test(`Verify pet ${pet.name} exists in system`, async () => {
    // 1. API call
    const response = await apiContext.get(`/v2/pet/${pet.petId}`);
    expect(response.status()).toBe(200);
    
    // 2. DB assertion
    const dbPet = await db.getPetById(pet.petId);
    expect(dbPet.status).toBe(pet.status);
    
    // 3. UI verification
    await page.goto(`/pet/${pet.petId}`);
    expect(page.locator('text=' + pet.name)).toBeVisible();
  });
}
```

**Key Concepts After Task:**
- ✅ Data parameterization
- ✅ Cross-domain testing
- ✅ Scenario-based testing
- ✅ Comprehensive test coverage

---

## 🗄️ Database Schema Reference

```sql
-- Petstore Database Schema
CREATE DATABASE petstore_db;

CREATE TABLE pets (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    status VARCHAR(50) DEFAULT 'available',
    pet_type VARCHAR(100),
    photo_urls TEXT[],
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT status_check CHECK (status IN ('available', 'pending', 'sold'))
);

CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    pet_id INT REFERENCES pets(id),
    user_id INT,
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    complete BOOLEAN DEFAULT FALSE,
    status VARCHAR(50),
    quantity INT DEFAULT 1,
    FOREIGN KEY (pet_id) REFERENCES pets(id)
);

-- Indexes for performance
CREATE INDEX idx_pets_status ON pets(status);
CREATE INDEX idx_orders_pet_id ON orders(pet_id);
CREATE INDEX idx_orders_user_id ON orders(user_id);

-- Common test queries
-- Check all available pets
SELECT id, name, status FROM pets WHERE status = 'available';

-- Get pet with order history
SELECT p.id, p.name, COUNT(o.id) as order_count 
FROM pets p 
LEFT JOIN orders o ON p.id = o.pet_id 
GROUP BY p.id, p.name;

-- Recent changes
SELECT * FROM pets 
WHERE updated_at > NOW() - INTERVAL '1 hour' 
ORDER BY updated_at DESC;

-- Data cleanup query
DELETE FROM orders WHERE created_at < NOW() - INTERVAL '30 days';
DELETE FROM pets WHERE id > 999; -- Remove test data
```

---

## 🎓 Learning Path Summary

| Phase | Duration | Focus | Tools |
|-------|----------|-------|-------|
| 1 | 2 weeks | UI Automation POM | Playwright, TypeScript |
| 2 | 2 weeks | API Testing | Playwright API, REST |
| 3 | 1 week | Database Testing | PostgreSQL, DatabaseHelper |
| 4 | 2 weeks | Performance Testing | JMeter, Metrics |
| 5 | 2 weeks | CI/CD Automation | Jenkins, Pipeline |
| 6 | 3 weeks | Integration & Advanced | All above + scenarios |

**Total: 12 weeks of hands-on learning**

---

## 📊 Success Criteria

After completing this roadmap, you should be able to:

- ✅ Design scalable Playwright frameworks with POM
- ✅ Write comprehensive API tests with validation
- ✅ Query and assert database state in tests
- ✅ Create performance tests and interpret metrics
- ✅ Build CI/CD pipelines with Jenkins
- ✅ Implement end-to-end testing workflows
- ✅ Troubleshoot issues across UI/API/DB/Performance layers
- ✅ Optimize test execution and database queries

---

## 🔗 Resources

- **Petstore API Docs:** https://swagger.io/tools/swagger-ui/
- **Playwright Docs:** https://playwright.dev
- **JMeter Guide:** https://jmeter.apache.org/usermanual/
- **PostgreSQL:** https://www.postgresql.org/docs/
- **Jenkins Pipeline:** https://www.jenkins.io/doc/book/pipeline/
