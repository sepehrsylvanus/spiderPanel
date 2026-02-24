async function getMainPageHtml() {
  try {
    const response = await fetch("https://morethanpanel.com/", {
      cache: "no-store",
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/132.0.0.0 Safari/537.36",
      },
    });

    if (!response.ok) {
      return null;
    }

    const html = await response.text();
    return html.replace(
      "<head>",
      '<head><base href="https://morethanpanel.com/">',
    );
  } catch {
    return null;
  }
}

export default async function Home() {
  const html = await getMainPageHtml();

  return (
    <main className="h-screen w-screen overflow-hidden">
      <iframe
        title="MoreThanPanel Main Page"
        className="h-full w-full border-0"
        srcDoc={html ?? undefined}
        src={html ? undefined : "https://morethanpanel.com/"}
      />
    </main>
  );
}
