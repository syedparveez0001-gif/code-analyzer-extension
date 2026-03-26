# Contributing to Code Analyzer

Thank you for your interest in contributing to Code Analyzer! We welcome contributions of all kinds.

## Ways to Contribute

- 🐛 **Report bugs** - Found an issue? Create a GitHub issue with details
- 💡 **Suggest features** - Have an idea? Open an issue to discuss
- 📝 **Improve docs** - Help clarify or improve documentation
- 💻 **Submit code** - Fix bugs or add features with a pull request

## Development Setup

1. **Fork the repository** on GitHub
2. **Clone your fork**:
   ```bash
   git clone https://github.com/YOUR-USERNAME/code-analyzer-extension.git
   cd code-analyzer-extension
   ```

3. **Set up LLM** (see SETUP.md)

4. **Load in Firefox**:
   - Go to `about:debugging#/runtime/this-firefox`
   - Click "Load Temporary Add-on"
   - Select `manifest.json`

5. **Make your changes**
6. **Test locally** - Reload extension and test on sample code
7. **Commit your changes** with clear messages
8. **Push to your fork**
9. **Create a Pull Request**

## Development Guidelines

### Code Style
- Use clear, descriptive variable names
- Add comments for complex logic
- Follow existing code patterns
- Keep functions focused and small

### File Organization
- Content scripts: `src/content.js`
- Background worker: `src/background.js`
- LLM integration: `src/llm-client.js`
- UI: `ui/sidebar.html`, `ui/sidebar.js`, `ui/sidebar.css`

### Testing
- Test your changes in Firefox with various code samples
- Verify connection to local LLM works
- Check browser console (F12) for errors
- Test with different models if possible

### Commit Messages
```
feat: Add dark mode support
fix: Resolve timeout issue with large files
docs: Update installation instructions
refactor: Simplify LLM client code
test: Add unit tests for prompt generation
```

## Pull Request Process

1. Update `README.md` with any new features
2. Update version in `manifest.json` if appropriate
3. Ensure your code follows existing style
4. Add comments for complex changes
5. Test thoroughly before submitting
6. Create a descriptive PR with:
   - Clear title
   - Description of changes
   - Any related issues
   - Screenshots if UI changes

## Areas for Contribution

### High Priority
- [ ] Test with more LLM models
- [ ] Add response caching
- [ ] Improve error messages
- [ ] Add keyboard shortcuts
- [ ] Support for more languages

### Medium Priority
- [ ] Dark mode UI
- [ ] Custom prompt templates
- [ ] Performance optimization
- [ ] Code-to-test generation
- [ ] GitHub integration

### Low Priority
- [ ] Alternative UI themes
- [ ] Extended documentation
- [ ] Tutorial videos
- [ ] Community examples

## Questions?

- 📖 Check `README.md` for usage info
- 🚀 See `SETUP.md` for setup help
- 🐛 Review existing issues for similar questions
- 💬 Open a new issue to discuss

## Code of Conduct

- Be respectful and inclusive
- Welcome diverse perspectives
- Help others learn
- Report harassment or abuse

## Recognition

Contributors will be acknowledged in:
- `CONTRIBUTORS.md` file
- GitHub contributors page
- Release notes for their contributions

---

**Thank you for making Code Analyzer better!** 🙏
