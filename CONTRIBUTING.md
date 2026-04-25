# Contributing to SkillNest 🎓

Thank you for contributing to SkillNest! To maintain the quality and stability of the platform, we follow a structured development process.

## 🌿 Branching Strategy (Gitflow)

We use a Gitflow-inspired model. All development happens on the `develop` branch.

- **`main`**: The production branch. Only stable, tested code is merged here.
- **`develop`**: The integration branch. All features and fixes are merged here first.
- **`feature/<name>`**: For new features. Branch off `develop`.
- **`fix/<name>`**: For bug fixes. Branch off `develop`.
- **`hotfix/<name>`**: For urgent production fixes. Branch off `main` and merge back to both `main` and `develop`.

### Workflow Example:
1. **Sync with remote**:
   ```bash
   git checkout develop
   git pull origin develop
   ```
2. **Create a feature branch**:
   ```bash
   git checkout -b feature/awesome-new-feature
   ```
3. **Commit changes** (see [Commit Conventions](#-commit-conventions)).
4. **Push and create a Pull Request**:
   ```bash
   git push origin feature/awesome-new-feature
   ```
   *Target the `develop` branch in your PR.*

## 📝 Commit Conventions

We follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:`: A new feature.
- `fix:`: A bug fix.
- `docs:`: Documentation changes.
- `style:`: Formatting, missing semi colons, etc; no code change.
- `refactor:`: Refactoring a specific section of the codebase.
- `test:`: Adding missing tests.
- `chore:`: Updating build tasks, package manager configs, etc; no production code change.

**Example:**
`feat(auth): implement automated OTP verification flow`

## 🚀 Pull Request Process

1. Ensure all tests pass (`npm test` in relevant directories).
2. Update documentation if your change affects usage.
3. Your PR should target the **`develop`** branch.
4. Once reviewed and approved, it will be merged into `develop`.

## 🎨 Code Standards

- **Linting**: Follow the project's ESLint rules.
- **Design**: All UI changes must adhere to the **Luminescent Atelier** design system (see `README.md`).
- **Clean Code**: Keep functions small, use descriptive names, and avoid over-engineering.

---
*By contributing, you agree that your contributions will be licensed under the project's license.*
