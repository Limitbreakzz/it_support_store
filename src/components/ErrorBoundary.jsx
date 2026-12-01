import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    // Log unexpected runtime errors for debugging without exposing internals in UI
    console.error('Storefront runtime error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-fallback" role="alert">
          <div className="error-fallback-card">
            <h1>เกิดข้อผิดพลาดในการแสดงผล</h1>
            <p>
              ขออภัยในความไม่สะดวก กรุณารีเฟรชหน้าเว็บอีกครั้งเพื่อกลับมาใช้งานตามปกติ
            </p>
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={() => window.location.reload()}
            >
              รีเฟรชหน้าเว็บ
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
