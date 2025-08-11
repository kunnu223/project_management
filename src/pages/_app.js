import Layout from "@/component/layout/Layout";
import "@/styles/globals.css";

export default function App({ Component, pageProps }) {
  const noLayout = Component.noLayout || false;

  if (noLayout) {
    return <Component {...pageProps} />;
  }

  return (
    <Layout role={pageProps.role} username={pageProps.username}>
      <Component {...pageProps} />
    </Layout>
  );
}
