import './App.css';

function App() {
  const iframeUrl =
    'https://metabase.production-aws.predixion.ai/public/dashboard/ba431194-94be-48a5-be28-d3bbb07c30e3';

  return (
    <div className="App" style={{ height: '100vh' }}>
      <header
        style={{
          background: '#282c34',
          padding: '1px',
          color: 'white',
          textAlign: 'center',
        }}
      >
        <h1>PDD Dashboard</h1>
      </header>
      <div
        style={{
          padding: '10px',
          height: 'calc(100vh - 100px)',
          width: '100%',
        }}
      >
        <iframe
          src={iframeUrl}
          frameBorder="0"
          width="100%"
          height="100%"
          allowTransparency
          style={{ border: '1px solid #ddd', borderRadius: '6px' }}
          title="PDD Dashboard"
        />
      </div>
    </div>
  );
}

export default App;
