import "./style.css"

export const metadata = {
  title: "My First Todo App",
  description: "by Norden",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body id="app-body">
        {children}
      </body>
    </html>
  );
}

