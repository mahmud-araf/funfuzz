## Agent learnings (maintained by agents)

- **Symptom**: Sensitive `.env` file was tracked in Git history. **Do instead**: Always verify currently tracked files with `git ls-files` and untrack secrets (`git rm --cached`) before publishing. **Verify**: `git ls-files .env` should return no results.
- **Symptom**: Maven wrapper JAR was being ignored by root `.gitignore`. **Do instead**: Use an exclamation mark to explicitly allow the wrapper JAR (`!backend/.mvn/wrapper/maven-wrapper.jar`). **Verify**: `git check-ignore backend/.mvn/wrapper/maven-wrapper.jar` should return no output.