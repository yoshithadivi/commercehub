
import { Component, type ErrorInfo, type ReactNode } from "react";

interface RemoteErrorBoundaryProps {
  children: ReactNode;
  remoteName: string;
}

interface RemoteErrorBoundaryState {
  hasError: boolean;
}

class RemoteErrorBoundary extends Component<
  RemoteErrorBoundaryProps,
  RemoteErrorBoundaryState
> {
  state: RemoteErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(): RemoteErrorBoundaryState {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error(
      `Error loading ${this.props.remoteName}:`,
      error,
      errorInfo,
    );
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-5 text-center">
          <h2 className="text-xl font-semibold text-neutral-900">
            Unable to load {this.props.remoteName}
          </h2>

          <p className="max-w-md text-sm text-neutral-500">
            This application is currently unavailable.
            Please try again.
          </p>

          <button
            onClick={this.handleReload}
            className="rounded-md bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700"
          >
            Reload application
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default RemoteErrorBoundary;
