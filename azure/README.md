# Azure DevOps CI/CD Pipelines Documentation

## 📋 Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Setup Instructions](#setup-instructions)
- [Pipeline Descriptions](#pipeline-descriptions)
- [Security Gates](#security-gates)
- [Environment Configuration](#environment-configuration)
- [Deployment Strategy](#deployment-strategy)
- [Troubleshooting](#troubleshooting)
- [Best Practices](#best-practices)

## 🎯 Overview

This project includes professional-grade Azure DevOps CI/CD pipelines for a **Next.js 16 + Electron** trading platform with comprehensive security testing (SAST/DAST) and deployment automation.

### Pipeline Structure

```
┌─────────────────────────────────────────────────────────────┐
│  PR PIPELINE (azure-pipelines-pr.yml)                       │
│  → Code quality checks                                      │
│  → Security scanning (SAST)                                 │
│  → Build verification                                       │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  CI PIPELINE (azure-pipelines-ci.yml)                       │
│  → Build & Test                                             │
│  → Security Scanning (SAST)                                 │
│  → Publish Artifacts                                        │
│    - Next.js standalone build                               │
│    - Electron Windows installer                             │
│    - Security reports                                       │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  CD PIPELINE (azure-pipelines-cd.yml)                       │
│  → Deploy to Dev (auto)                                     │
│  → DAST Scanning (OWASP ZAP, Lighthouse)                    │
│  → Deploy to Staging (approval required)                    │
│  → Deploy to Production (approval + blue-green)             │
└─────────────────────────────────────────────────────────────┘
```

## 🏗️ Architecture

### Technology Stack
- **Next.js**: 16.0.10 with App Router
- **React**: 19.2.1
- **TypeScript**: 5.x
- **Electron**: 31.2.0
- **Build Tool**: npm
- **Container**: Docker (Node 20-alpine)

### Deployment Targets
- **Web Application**: Azure Web Apps (Linux)
- **Desktop Application**: Azure Blob Storage
- **Deployment Strategy**: Blue-Green (zero downtime)

## ✅ Prerequisites

### Azure DevOps Setup

1. **Azure DevOps Project**
   ```
   - Create new project in Azure DevOps
   - Enable Pipelines feature
   ```

2. **Service Connections**
   ```
   - Azure Resource Manager (for Azure deployments)
   - npm (if publishing packages)
   - Docker Registry (if using containers)
   ```

3. **Agent Pools**
   ```
   - Microsoft-hosted: ubuntu-latest (for web build)
   - Microsoft-hosted: windows-latest (for Electron build)
   ```

### Azure Resources

1. **Development Environment**
   - Azure Web App (Linux, Node 20): `nextapp-dev`
   - Azure Storage Account: `nextappdevsa`
   - Resource Group: `rg-nextapp-dev`

2. **Staging Environment**
   - Azure Web App (Linux, Node 20): `nextapp-staging`
   - Azure Storage Account: `nextappsta`
   - Resource Group: `rg-nextapp-staging`

3. **Production Environment**
   - Azure Web App (Linux, Node 20): `nextapp-prod`
   - Azure Storage Account: `nextappprodsa`
   - Resource Group: `rg-nextapp-prod`
   - **Deployment Slots**: staging, production

## 🚀 Setup Instructions

### Step 1: Import Pipelines to Azure DevOps

1. **Navigate to Pipelines**
   ```
   Azure DevOps → Your Project → Pipelines → New Pipeline
   ```

2. **Select Repository**
   ```
   Where is your code? → Azure Repos Git / GitHub
   Select your repository
   ```

3. **Configure Pipeline**
   ```
   Configure your pipeline → Existing Azure Pipelines YAML file
   
   For PR Pipeline:
   Path: /azure/azure-pipelines-pr.yml
   Name: PR-Validation
   
   For CI Pipeline:
   Path: /azure/azure-pipelines-ci.yml
   Name: CI-Pipeline
   
   For CD Pipeline:
   Path: /azure/azure-pipelines-cd.yml
   Name: CD-Pipeline
   ```

### Step 2: Create Variable Groups

Navigate to **Pipelines → Library → Variable groups**

#### 1. `azure-shared-config` (Shared)
```yaml
AZURE_REGION: "East US"
NODE_VERSION: "20.x"
BUILD_CONFIGURATION: "Release"
```

#### 2. `dev-config` (Development)
```yaml
DEV_WEBAPP_NAME: "nextapp-dev"
DEV_STORAGE_ACCOUNT: "nextappdevsa"
AZURE_SUBSCRIPTION: "your-azure-subscription"
```

#### 3. `staging-config` (Staging)
```yaml
STAGING_WEBAPP_NAME: "nextapp-staging"
STAGING_STORAGE_ACCOUNT: "nextappstasa"
AZURE_SUBSCRIPTION: "your-azure-subscription"
```

#### 4. `prod-config` (Production)
```yaml
PROD_WEBAPP_NAME: "nextapp-prod"
PROD_STORAGE_ACCOUNT: "nextappprodsa"
AZURE_SUBSCRIPTION: "your-azure-subscription"
```

### Step 3: Create Environments

Navigate to **Pipelines → Environments → New environment**

#### 1. Development Environment
```
Name: development
Description: Development environment (auto-deploy)
Approvals: None
```

#### 2. Staging Environment
```
Name: staging
Description: Staging environment (requires approval)
Approvals: 
  - Required approvers: 1
  - Approvers: Lead Developer, QA Lead
```

#### 3. Production Environment
```
Name: production
Description: Production environment (requires approval)
Approvals:
  - Required approvers: 2
  - Approvers: Tech Lead, Product Manager, DevOps Lead
  - Instructions: "Verify staging deployment, review change log"
```

### Step 4: Configure Branch Policies

Navigate to **Repos → Branches → main → Branch policies**

```yaml
Require a minimum number of reviewers: 1
Check for linked work items: Required
Check for comment resolution: Required
Build validation:
  - PR-Validation pipeline: Required
  - CI-Pipeline: Optional
```

### Step 5: Update Pipeline References

In `azure-pipelines-cd.yml`, update line 16:
```yaml
resources:
  pipelines:
    - pipeline: ci_build
      source: 'CI-Pipeline'  # ← Your CI pipeline name
```

## 📝 Pipeline Descriptions

### PR Validation Pipeline (`azure-pipelines-pr.yml`)

**Purpose**: Validate pull requests before merging

**Triggers**: 
- Pull requests to `main`, `develop`, `release/*`

**Steps**:
1. ✅ TypeScript compilation check
2. ✅ ESLint analysis
3. ✅ npm audit (security)
4. ✅ Secret scanning
5. ✅ Unit tests
6. ✅ Build verification

**Duration**: ~5-10 minutes

---

### CI Pipeline (`azure-pipelines-ci.yml`)

**Purpose**: Build, test, and publish artifacts

**Triggers**:
- Push to `main`, `develop`, `release/*`

**Stages**:

1. **Build & Test** (15-20 min)
   - Install dependencies (with caching)
   - Run TypeScript compilation
   - Run ESLint
   - Execute unit tests
   - Build Next.js standalone
   - Build Electron (Windows)
   - **Build Docker image**
   - **Scan Docker image with Trivy**
   - Publish artifacts

2. **Security Scanning (SAST)** (10-15 min)
   - npm audit
   - OWASP Dependency Check (CVE scanning)
   - Trivy container scanning
   - ESLint security plugins
   - Dependency analysis
   - Secret scanning
   - TypeScript security validation

3. **Quality Gate** (1 min)
   - Validate all checks passed
   - Ready for deployment

**Artifacts**:
- `drop/nextapp-web-*.zip` - Next.js standalone build
- `electron-drop/` - Electron Windows installer
- `security-reports/` - Security scan results (npm audit, OWASP reports, ESLint)
- `trivy-reports/` - Container vulnerability scan results

---

### CD Pipeline (`azure-pipelines-cd.yml`)

**Purpose**: Deploy to environments with security validation

**Triggers**:
- Manual
- Automatic on CI pipeline completion

**Stages**:

1. **Deploy to Dev** (5-10 min)
   - Deploy web app to Azure Web App (Dev)
   - Upload Electron build to storage
   - Health checks

2. **DAST Scanning** (20-30 min)
   - OWASP ZAP baseline scan
   - Lighthouse CI (performance & security)
   - Security headers validation
   - SSL/TLS configuration check

3. **Deploy to Staging** (5-10 min)
   - **Requires manual approval**
   - Deploy to staging slot
   - Smoke tests

4. **Deploy to Production** (10-15 min)
   - **Requires manual approval + justification**
   - Blue-green deployment (zero downtime)
   - Deploy to staging slot
   - Swap slots to production
   - Health monitoring
   - Auto-rollback on failure

## 🔒 Security Gates

### SAST (Static Application Security Testing)

**Tools Used**:
- **npm audit**: Dependency vulnerability scanning
- **OWASP Dependency Check**: CVE database scanning (National Vulnerability Database)
- **ESLint Security Plugins**: Code security analysis
- **Secret Scanning**: Detect hardcoded credentials
- **TypeScript Strict Mode**: Type safety validation

**Configuration**:
- npm Audit Level: `moderate` (fails on moderate+ vulnerabilities)
- OWASP CVSS Threshold: `7.0` (fails on HIGH+ severity)
- ESLint: Zero warnings policy
- Secret patterns: 8+ common patterns

**Reports Generated**:
- `npm-audit-report.json`
- `owasp-reports/dependency-check-report.html` (interactive dashboard)
- `owasp-reports/dependency-check-report.json` (machine-readable)
- `owasp-reports/dependency-check-report.xml` (legacy format)
- `owasp-reports/dependency-check-report.sarif` (GitHub integration)
- `eslint-security-report.json`
- `secret-scan-results.txt`

#### OWASP Dependency Check Details

**What it does**:
- Scans all project dependencies against National Vulnerability Database (NVD)
- Identifies CVEs (Common Vulnerabilities and Exposures)
- Analyzes transitive dependencies
- Supports offline mode with cached CVE database (~500MB)

**Offline Mode**:
- First run: Downloads CVE database (15-30 minutes)
- Subsequent runs: Uses cached database (2-5 minutes)
- Database cached at: `$(Pipeline.Workspace)/.owasp-cache`
- Daily updates recommended but not required

**CVSS Scoring**:
| Severity | CVSS Range | Action |
|----------|------------|--------|
| **CRITICAL** | 9.0-10.0 | 🚫 Block release immediately |
| **HIGH** | 7.0-8.9 | ⚠️ Review required (pipeline fails) |
| **MEDIUM** | 4.0-6.9 | ⚡ Monitor & plan update |
| **LOW** | 0.1-3.9 | 📋 Track in backlog |

**Suppression File**:
- Location: `azure/owasp-suppressions.xml`
- Use for false positives
- Requires justification in XML notes
- Supports CVE-specific and pattern-based suppressions
- Example usage:
  ```xml
  <suppress>
    <notes>CVE-2024-XXXXX: False positive - not using vulnerable function</notes>
    <packageUrl regex="true">^pkg:npm/package-name@.*$</packageUrl>
    <cve>CVE-2024-XXXXX</cve>
  </suppress>
  ```

**Report Formats**:
- **HTML**: Interactive dashboard for human review
- **JSON**: Machine-parseable for automation
- **XML**: Legacy tools integration
- **SARIF**: GitHub Security tab integration
- **CSV**: Spreadsheet analysis

---

#### Trivy Container Scanning Details

**What it does**:
- Scans Docker container images for OS and library vulnerabilities
- Detects CVEs in base images (Alpine Linux, Node.js runtime)
- Analyzes application dependencies inside containers
- Checks for misconfigurations and secrets in images
- Supports offline mode with cached vulnerability database

**How it works**:
1. Builds Docker image from Next.js standalone build
2. Scans image layers for known vulnerabilities
3. Reports vulnerabilities by severity (CRITICAL, HIGH, MEDIUM, LOW)
4. Generates multiple report formats (JSON, SARIF, table)

**Offline Mode**:
- First run: Downloads vulnerability database (5-10 minutes)
- Subsequent runs: Uses cached database (1-2 minutes)
- Database cached at: `$(Pipeline.Workspace)/.trivy-cache`
- Database size: ~100-200MB
- Update recommended: Weekly

**Severity Levels**:
| Severity | Description | Action |
|----------|-------------|--------|
| **CRITICAL** | 9.0-10.0 CVSS | 🚫 Block deployment immediately |
| **HIGH** | 7.0-8.9 CVSS | ⚠️ Review required before release |
| **MEDIUM** | 4.0-6.9 CVSS | ⚡ Plan remediation |
| **LOW** | 0.1-3.9 CVSS | 📋 Track for future updates |

**What Trivy Scans**:
- **OS Packages**: Alpine Linux packages (musl, busybox, openssl, etc.)
- **Node.js Runtime**: Node.js binary vulnerabilities
- **Application Dependencies**: npm packages bundled in container
- **Configuration**: Dockerfile best practices
- **Secrets**: Hardcoded credentials in layers

**Ignore File (.trivyignore)**:
- Location: `azure/.trivyignore`
- Use for false positives or accepted risks
- Format: One CVE ID per line with comments
- Example:
  ```
  # CVE-2024-XXXXX
  # Reason: Alpine backported fix, version unchanged
  # Review: 2026-03-01
  CVE-2024-XXXXX
  ```

**Report Formats**:
- **JSON**: Machine-readable for automation (`trivy-report.json`)
- **SARIF**: GitHub Security tab integration (`trivy-report.sarif`)
- **Table**: Human-readable console output (`trivy-report.txt`)
- **Full Scan**: All severities for reference (`trivy-report-full.json`)

**Best Practices**:
- Use latest Node.js Alpine images (node:20-alpine)
- Scan images before pushing to registry
- Update base images monthly
- Review HIGH/CRITICAL vulnerabilities before release
- Document suppressions in `.trivyignore`
- Monitor Trivy database updates
- Integrate with GitHub Security tab (SARIF upload)

**Common Findings**:
1. **Alpine Linux CVEs**: Often false positives (backported fixes)
2. **Node.js Runtime**: Update base image to latest patch version
3. **npm Packages**: Update dependencies or suppress if false positive
4. **Secrets**: Remove from Dockerfile and use environment variables

---

### DAST (Dynamic Application Security Testing)

**Tools Used**:
- **OWASP ZAP**: Web application vulnerability scanner
- **Lighthouse CI**: Performance & security audits
- **testssl.sh**: SSL/TLS configuration testing
- **Custom Scripts**: Security headers validation

**Scans Performed**:
- Baseline security scan (OWASP Top 10)
- Security headers presence/configuration
- SSL/TLS cipher suites
- Performance & accessibility

**Reports Generated**:
- `zap-baseline-report.html`
- `lighthouse/` reports
- `testssl-report.json`
- `headers.txt`

## ⚙️ Environment Configuration

### Next.js Security Headers

Add to `next.config.ts`:

```typescript
async headers() {
  return [
    {
      source: '/(.*)',
      headers: [
        {
          key: 'X-Frame-Options',
          value: 'DENY',
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff',
        },
        {
          key: 'X-XSS-Protection',
          value: '1; mode=block',
        },
        {
          key: 'Referrer-Policy',
          value: 'strict-origin-when-cross-origin',
        },
        {
          key: 'Permissions-Policy',
          value: 'geolocation=(), microphone=(), camera=()',
        },
        {
          key: 'Content-Security-Policy',
          value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://s3.tradingview.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:;",
        },
      ],
    },
  ];
}
```

### Environment Variables

Create `.env.example`:
```env
# API Configuration
NEXT_PUBLIC_API_URL=https://api.example.com
NEXT_PUBLIC_ENVIRONMENT=development

# Feature Flags
NEXT_PUBLIC_ENABLE_ANALYTICS=true
NEXT_PUBLIC_ENABLE_DEBUG=false

# Trading Configuration
NEXT_PUBLIC_TRADINGVIEW_ENABLED=true
```

## 🔄 Deployment Strategy

### Blue-Green Deployment

**Benefits**:
- Zero downtime deployments
- Instant rollback capability
- Safe production updates

**How it works**:
1. Deploy new version to **staging slot**
2. Warm up the staging slot (health checks)
3. **Swap** staging ↔ production slots
4. Monitor production health
5. Auto-rollback if issues detected

**Azure Web App Slots**:
- `production` (active slot)
- `staging` (inactive slot for deployment)

### Rollback Procedure

**Automatic Rollback**:
- Triggered on health check failures
- Swaps slots back to previous version
- Notifies team via pipeline failure

**Manual Rollback**:
```bash
az webapp deployment slot swap \
  --name nextapp-prod \
  --resource-group rg-nextapp-prod \
  --slot staging \
  --target-slot production
```

## 🐛 Troubleshooting

### Common Issues

#### 1. Pipeline Fails on npm install
```
Error: npm ERR! code EINTEGRITY
```
**Solution**: Clear npm cache
```yaml
- script: npm cache clean --force
- script: rm -rf node_modules package-lock.json
- script: npm install
```

#### 2. Electron Build Fails on Linux Agent
```
Error: Cannot create Windows installer on Linux
```
**Solution**: Use Windows agent for Electron build
```yaml
pool:
  vmImage: 'windows-latest'
```

#### 3. OWASP Dependency Check First Run Timeout
```
Error: Job timeout after 30 minutes during CVE database download
```
**Solution**: Increase timeout for first run (subsequent runs will be fast)
```yaml
- script: |
    docker run ... owasp/dependency-check:latest ...
  timeoutInMinutes: 45  # Allow time for initial database download
```

**Alternative**: Pre-populate cache
```yaml
# Manual step before first pipeline run
- script: |
    mkdir -p $(Pipeline.Workspace)/.owasp-cache
    docker run --rm \
      -v $(Pipeline.Workspace)/.owasp-cache:/usr/share/dependency-check/data:rw \
      owasp/dependency-check:latest \
      --updateonly \
      --data /usr/share/dependency-check/data
  displayName: 'Pre-download OWASP CVE Database'
```

#### 4. OWASP Scan Fails with High CVEs
```
Error: Build failed due to CVSS >= 7.0 vulnerabilities
```
**Solution Options**:

a) **Review and update dependencies** (recommended):
```bash
npm outdated
npm update
```

b) **Temporary: Lower threshold** (not recommended for production):
```yaml
--failOnCVSS 9  # Only fail on CRITICAL
```

c) **Suppress false positives** in `azure/owasp-suppressions.xml`:
```xml
<suppress>
  <notes>Justification for suppression</notes>
  <packageUrl regex="true">^pkg:npm/package@.*$</packageUrl>
  <cve>CVE-2024-XXXXX</cve>
</suppress>
```

d) **Use continueOnError** for initial assessment (temporary):
```yaml
continueOnError: true  # Don't fail build, just warn
```

#### 5. OWASP Cache Corruption
```
Error: Database corruption or version mismatch
```
**Solution**: Clear cache and force re-download
```yaml
# In pipeline or manually
- script: |
    rm -rf $(Pipeline.Workspace)/.owasp-cache
    # Next run will download fresh database
```

Or manually clear Azure Pipeline cache:
```
Pipelines → More actions → Manage caches → Delete 'owasp-cve-db'
```

#### 6. Trivy Scan Fails - Database Download Timeout
```
Error: Failed to download vulnerability database
```
**Solution**: Increase timeout or pre-download database
```yaml
# Increase timeout
- script: docker run ... aquasec/trivy:latest ...
  timeoutInMinutes: 30  # Increase from 20

# Or pre-download database
- script: |
    docker run --rm \
      -v $(Pipeline.Workspace)/.trivy-cache:/root/.cache/trivy \
      aquasec/trivy:latest image --download-db-only
  displayName: 'Pre-download Trivy Database'
```

#### 7. Trivy Reports High CVEs in Base Image
```
Error: Multiple CRITICAL vulnerabilities in node:20-alpine
```
**Solution Options**:

a) **Update to latest base image** (recommended):
```dockerfile
# In Dockerfile, update base image
FROM node:20.11.0-alpine  # Specify exact version
# Check: https://hub.docker.com/_/node
```

b) **Verify if CVEs are false positives**:
```bash
# Check Alpine security tracker
# https://security.alpinelinux.org/
# Many CVEs are backported but version unchanged
```

c) **Suppress false positives** in `azure/.trivyignore`:
```
# CVE-2024-XXXXX
# Reason: Alpine backported fix in 3.19.0 but version shows 3.18.5
# Verified: https://security.alpinelinux.org/branch/v3.19
CVE-2024-XXXXX
```

d) **Switch to different base image**:
```dockerfile
# Try official Node.js Debian slim
FROM node:20-slim
# Or distroless
FROM gcr.io/distroless/nodejs20-debian12
```

#### 8. Trivy Cache Corruption
```
Error: Database schema mismatch or corruption
```
**Solution**: Clear Trivy cache
```bash
# In pipeline or manually
rm -rf $(Pipeline.Workspace)/.trivy-cache
# Next run will download fresh database
```

Or clear Azure Pipeline cache:
```
Pipelines → More actions → Manage caches → Delete 'trivy-db'
```

#### 9. Docker Build Fails During Trivy Scan
```
Error: Cannot connect to Docker daemon
```
**Solution**: Ensure Docker is available
```yaml
# Verify Docker service
- script: |
    docker version
    docker ps
  displayName: 'Verify Docker'

# Restart Docker if needed (on self-hosted agents)
- script: sudo systemctl restart docker
  displayName: 'Restart Docker'
```

#### 10. Security Headers Not Applied
```
Warning: X-Frame-Options missing
```
**Solution**: Configure headers in `next.config.ts` (see Environment Configuration)

#### 4. OWASP ZAP Scan Times Out
```
Error: Container timeout after 30 minutes
```
**Solution**: Increase job timeout
```yaml
jobs:
  - job: DASTScan
    timeoutInMinutes: 60
```

#### 5. Deployment Slot Swap Fails
```
Error: Slot swap failed - application unhealthy
```
**Solution**: Check application health endpoint
```bash
curl https://nextapp-prod-staging.azurewebsites.net/api/health
```

### Debug Mode

Enable verbose logging in pipelines:

```yaml
variables:
  system.debug: true
```

## ✨ Best Practices

### 1. Semantic Versioning
- Use version format: `major.minor.patch`
- Auto-increment patch on each build
- Tag releases in Git

### 2. Caching Strategy
- Cache npm packages (keyed by `package-lock.json`)
- Cache Next.js build (keyed by `next.config.ts`)
- Cache Electron binaries
- **Cache OWASP CVE database** (~500MB, saves 15-30 min per build)
  - Key: `owasp-cve-db | "$(Agent.OS)" | v3`
  - Update weekly for latest CVE data
- **Cache Trivy vulnerability database** (~200MB, saves 5-10 min per build)
  - Key: `trivy-db | "$(Agent.OS)" | v3`
  - Update weekly for latest container CVEs

### 3. Security
- Store secrets in Azure Key Vault
- Use managed identities for Azure resources
- Rotate service principal credentials quarterly
- Enable secret scanning in CI
- **Review OWASP Dependency Check reports** before every release
- **Review Trivy container scan reports** before deploying images
- **Maintain suppression files** (`owasp-suppressions.xml` and `.trivyignore`) with justifications
- **Update CVSS threshold** based on risk tolerance (7.0 for production)
- **Schedule CVE database updates** weekly or after major CVE announcements
- **Update base Docker images** monthly (node:20-alpine)
- **Track security metrics** (vulnerability trends, MTTR for CVEs)
- **Scan images before registry push** to prevent vulnerable images in production

### 4. Testing
- Maintain >80% code coverage
- Run security scans on every PR (including OWASP Dependency Check)
- **Scan Docker images with Trivy** before registry push
- DAST scan before staging deployment
- E2E tests in staging environment
- **Review CVE scan results** before merging PRs with new dependencies
- **Test container security** in isolated environments

### 5. Monitoring
- Enable Application Insights on all environments
- Set up alerts for deployment failures
- Monitor pipeline execution time
- Track security scan trends
- **Dashboard for CVE metrics**: Track vulnerability count, severity distribution, remediation time
- **Monitor container CVEs**: Track base image vulnerabilities and update frequency
- **Alert on HIGH/CRITICAL CVEs**: Immediate notification for critical vulnerabilities

### 6. Documentation
- Keep pipeline YAML files documented
- Maintain CHANGELOG.md
- Document environment-specific configurations
- Update README on pipeline changes
- **Document CVE suppressions** with clear justifications in `owasp-suppressions.xml` and `.trivyignore`
- **Maintain security runbook** for responding to vulnerability findings

## 📚 Additional Resources

### Official Documentation
- [Azure Pipelines YAML Reference](https://docs.microsoft.com/azure/devops/pipelines/yaml-schema)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [OWASP Dependency Check](https://jeremylong.github.io/DependencyCheck/)
- [OWASP Dependency Check Docker](https://hub.docker.com/r/owasp/dependency-check)
- [Trivy Documentation](https://aquasecurity.github.io/trivy/)
- [Trivy Docker Hub](https://hub.docker.com/r/aquasec/trivy)
- [OWASP ZAP Docker](https://www.zaproxy.org/docs/docker/)
- [Docker Security Best Practices](https://docs.docker.com/develop/security-best-practices/)
- [Electron Builder](https://www.electron.build/)

### Security Resources
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [National Vulnerability Database (NVD)](https://nvd.nist.gov/)
- [OWASP Dependency Check Suppression](https://jeremylong.github.io/DependencyCheck/general/suppression.html)
- [Trivy Vulnerability Database](https://github.com/aquasecurity/trivy-db)
- [Alpine Linux Security](https://security.alpinelinux.org/)
- [CVE Details](https://www.cvedetails.com/)
- [Security Headers Best Practices](https://securityheaders.com/)
- [npm Audit Documentation](https://docs.npmjs.com/cli/audit)
- [CVSS v3.1 Calculator](https://www.first.org/cvss/calculator/3.1)
- [Docker Hub Official Images](https://hub.docker.com/_/node)

### Next.js Resources
- [Next.js Security Headers](https://nextjs.org/docs/advanced-features/security-headers)
- [Next.js Standalone Output](https://nextjs.org/docs/advanced-features/output-file-tracing)

## 🤝 Contributing

When modifying pipelines:

1. Test changes in a feature branch
2. Create PR with pipeline YAML changes
3. Validate in PR pipeline
4. Get approval from DevOps team
5. Merge to main

---

**Version**: 1.0.0  
**Last Updated**: January 2, 2026  
**Maintained by**: DevOps Team
