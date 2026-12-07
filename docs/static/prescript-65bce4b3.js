
    window.fetchData = (() => {
      const contentIndexUrl = new URL("contentIndex.json", document.currentScript.src);
      let request;
      const load = () => request ??= fetch(contentIndexUrl).then((response) => {
        if (!response.ok) throw new Error(`Unable to load content index: ${response.status}`);
        return response.json();
      });
      return { then: (resolve, reject) => load().then(resolve, reject) };
    })();
  
