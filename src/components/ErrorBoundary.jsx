import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("🚨 Error caught by ErrorBoundary:", error, errorInfo);
    this.setState({ errorInfo });
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={styles.container}>
          <h1>Something went wrong 😢</h1>
          <p>Please try refreshing the page or contact support.</p>
          <button onClick={this.handleReload} style={styles.button}>Reload Page</button>
        </div>
      );
    }

    return this.props.children;
  }
}

const styles = {
  container: {
    padding: '3rem',
    textAlign: 'center',
    backgroundColor: '#fdf2f2',
    color: '#b91c1c',
    fontFamily: 'sans-serif',
  },
  button: {
    marginTop: '1rem',
    backgroundColor: '#dc2626',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1.2rem',
    borderRadius: '6px',
    cursor: 'pointer',
  },
};

export default ErrorBoundary;
