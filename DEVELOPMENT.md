# Development Guide

## Quick Start

### 1. Setup
```bash
npm install
```

### 2. Development
```bash
npm run dev
```
Access at: `http://localhost:4002/app/incidents/webapp/`

### 3. Build
```bash
npm run build
```

### 4. Lint
```bash
npm run lint
```

---

## Code Patterns

### Controller Pattern

```javascript
sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "servicenow/incidents/app/util/formatter",
  "servicenow/incidents/app/util/helper"
], function (Controller, formatter, helper) {
  "use strict";

  return Controller.extend("namespace.controller.YourController", {
    
    formatter: formatter,

    onInit: function () {
      try {
        // Your init logic
      } catch (error) {
        helper.showErrorMessage(`Init error: ${error.message}`);
        console.error("Error:", error);
      }
    },

    onNavigate: function () {
      try {
        helper.navigateTo(this, "RouteName", { param: "value" });
      } catch (error) {
        helper.showErrorMessage(`Navigation error: ${error.message}`);
      }
    }
  });
});
```

### Formatter Usage in Views

```xml
<!-- In view definition -->
<Text text="{
  path: 'model>/priority',
  formatter: '.formatter.formatPriority'
}"/>

<ObjectStatus 
  state="{
    path: 'model>/status',
    formatter: '.formatter.formatStatus'
  }"/>
```

### Error Handling Pattern

```javascript
_loadData: function () {
  try {
    sap.ui.core.BusyIndicator.show();
    const oModel = this.getView().getModel();
    
    oModel.read("/EntitySet", {
      success: (oData) => {
        sap.ui.core.BusyIndicator.hide();
        this._processData(oData);
      },
      error: (oError) => {
        sap.ui.core.BusyIndicator.hide();
        const sMessage = oError.responseText ? 
          JSON.parse(oError.responseText).error.message : 
          oError.message;
        helper.showErrorMessage(`Load failed: ${sMessage}`);
        console.error("Error:", oError);
      }
    });
  } catch (error) {
    sap.ui.core.BusyIndicator.hide();
    helper.showErrorMessage(`Operation failed: ${error.message}`);
    console.error("Error:", error);
  }
}
```

---

## Common Tasks

### Add New Formatter

1. Open `app/incidents/webapp/util/formatter.js`
2. Add new method:
```javascript
formatCustomField: function (value) {
  // Your formatting logic
  return formattedValue;
}
```
3. Use in view:
```xml
<Text text="{
  path: 'model>/field',
  formatter: '.formatter.formatCustomField'
}"/>
```

### Add New Helper Function

1. Open `app/incidents/webapp/util/helper.js`
2. Add method to returned object:
```javascript
myHelper: function (param) {
  // Your helper logic
  return result;
}
```
3. Use in controller:
```javascript
const result = helper.myHelper(value);
```

### Create New View

1. Create XML file: `app/incidents/webapp/view/MyView.view.xml`
2. Create controller: `app/incidents/webapp/controller/MyController.controller.js`
3. Add route to `manifest.json`:
```json
{
  "pattern": "myroute",
  "name": "MyRoute",
  "target": ["MyTarget"]
}
```
4. Add target:
```json
{
  "viewName": "servicenow.incidents.app.view.MyView",
  "viewId": "myView"
}
```

### Add Backend Endpoint

1. Open `srv/incident-service.cds`
2. Define entity or function
3. Implement in `srv/incident-service.js`:
```javascript
srv.on('READ', 'MyEntity', async (req) => {
  try {
    logger.info('Reading MyEntity');
    return await db.run(SELECT.from('my_entity_table'));
  } catch (error) {
    logger.error('Error reading:', error.message);
    req.error(500, 'Failed to read');
  }
});
```

---

## Debugging

### Browser DevTools

1. Open F12
2. Check Network tab for API calls
3. Check Console for errors and logs
4. Use Debugger tab for breakpoints

### Backend Debugging

```bash
# Run with debug
node --inspect srv/incident-service.js

# Then open chrome://inspect in Chrome
```

### Check Logs

Backend logs appear in terminal:
```
[incident-service] - INFO: Your message
[incident-service] - ERROR: Error message
```

---

## Testing

### Write Unit Test

```javascript
describe("YourController", function () {
  let oController;

  beforeEach(function () {
    // Setup
  });

  it("should do something", function () {
    expect(oController.someMethod).toBeDefined();
  });
});
```

### Run Tests

```bash
npm test
```

### Test Coverage

```bash
npm test -- --coverage
```

---

## Performance Tips

1. **Use OData Filters**
   ```bash
   /Incidents?$filter=priority eq 1
   ```

2. **Paginate Large Results**
   ```bash
   /Incidents?$top=50&$skip=0
   ```

3. **Select Only Needed Fields**
   ```bash
   /Incidents?$select=ID,number,title
   ```

4. **Cache at Frontend Level**
   ```javascript
   if (!this.oCachedData) {
     // Fetch data
     this.oCachedData = oData;
   }
   ```

---

## Git Workflow

### Commit Message Format

```
[TYPE] Brief description

Detailed explanation if needed

Fixes #123
```

Types: feat, fix, docs, style, refactor, test

### Example

```
[feat] Add incident filter functionality

Implemented priority-based filtering in list view
- Added filter button to toolbar
- Created filter dialog
- Updated query to use OData filter

Fixes #45
```

---

## Common Issues & Solutions

### Module Not Found
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Port in Use
```bash
# Kill process on port 4002
lsof -i :4002 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

### Database Locked
```bash
# Delete database and recreate
rm db.sqlite
npm run dev
```

### CORS Errors
- Check backend CORS configuration
- Verify request headers
- Use correct protocol/port

---

## Resources

- [SAP UI5 Documentation](https://sapui5.hana.ondemand.com/)
- [CAP Documentation](https://cap.cloud.sap/)
- [OData Documentation](https://www.odata.org/)
- [ESLint Configuration](https://eslint.org/)

---

## Useful Commands

```bash
# Start development
npm run dev

# Build application
npm run build

# Run tests
npm test

# Lint code
npm run lint

# Fix linting issues
npm run lint -- --fix

# View npm scripts
npm run
```

---

## Best Practices

1. ✅ Always use try-catch for error handling
2. ✅ Use helper functions for common tasks
3. ✅ Format UI values with formatter
4. ✅ Log important events
5. ✅ Validate user input
6. ✅ Handle null/undefined gracefully
7. ✅ Write tests for critical functions
8. ✅ Keep components small and focused
9. ✅ Reuse code via utilities
10. ✅ Document complex logic

---

## Getting Help

1. Check existing documentation in README files
2. Search GitHub issues
3. Review error logs
4. Debug with browser DevTools
5. Consult team members

Happy coding! 🚀
