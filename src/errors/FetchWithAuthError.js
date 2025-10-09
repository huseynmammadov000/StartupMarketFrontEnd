class FetchWithAuthError extends Error {
    constructor(message, status) {
      super(message);
      this.name = "FetchWithAuthError";
      this.status = status;
    }
  }
  
  export default FetchWithAuthError;
  