(function (global) {
  const STORAGE_KEYS = {
    applications: 'namuhuga_applications',
    content: 'namuhuga_content',
  };

  function getStorage() {
    try {
      return global.localStorage;
    } catch (error) {
      return null;
    }
  }

  function parseStoredValue(value, fallback) {
    if (!value) return fallback;
    try {
      return JSON.parse(value);
    } catch (error) {
      return fallback;
    }
  }

  function getApplications() {
    const storage = getStorage();
    if (!storage) return [];
    return parseStoredValue(storage.getItem(STORAGE_KEYS.applications), []);
  }

  function saveApplications(applications) {
    const storage = getStorage();
    if (!storage) return applications;
    storage.setItem(STORAGE_KEYS.applications, JSON.stringify(applications));
    return applications;
  }

  function addApplication(app) {
    const applications = getApplications();
    const newApp = {
      ...app,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    applications.push(newApp);
    saveApplications(applications);
    return newApp;
  }

  function getContent() {
    const storage = getStorage();
    if (!storage) return {};
    return parseStoredValue(storage.getItem(STORAGE_KEYS.content), {});
  }

  function saveContent(content) {
    const storage = getStorage();
    if (!storage) return content;
    const merged = { ...getContent(), ...content };
    storage.setItem(STORAGE_KEYS.content, JSON.stringify(merged));
    return merged;
  }

  global.schoolDB = {
    getApplications,
    addApplication,
    getContent,
    saveContent,
  };
})(window);
