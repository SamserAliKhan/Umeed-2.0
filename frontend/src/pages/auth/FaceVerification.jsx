import { useState, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  Camera, RefreshCw, Lock, Shield, Lightbulb,
  CheckCircle, AlertCircle, Settings, HeadsetIcon
} from "lucide-react";
import "./Auth.css";

const steps = [
  { label: "Registration",     done: true  },
  { label: "OTP Verified",     done: true  },
  { label: "Face Verification",done: false, active: true },
  { label: "Vote",             done: false },
];

const instructions = [
  { num: 1, title: "Position Yourself",    desc: "Center your face within the frame guides" },
  { num: 2, title: "Ensure Good Lighting", desc: "Make sure your face is well-lit and clearly visible" },
  { num: 3, title: "Remove Obstructions",  desc: "Take off glasses, hats, or masks if possible" },
  { num: 4, title: "Stay Still",           desc: "Hold steady when capturing your photo" },
  { num: 5, title: "Click Capture",        desc: "Press the capture button when ready" },
];

const proTips = [
  "Use natural daylight when possible",
  "Look directly at the camera",
  "Maintain a neutral expression",
  "Avoid backlighting or shadows",
];

const privacyPoints = [
  { icon: <Lock size={14} />,    text: "Your biometric data is encrypted using AES-256 encryption" },
  { icon: <Shield size={14} />,  text: "Images are stored securely on the blockchain" },
  { icon: <Camera size={14} />,  text: "Your photo is never shared with third parties" },
  { icon: <Shield size={14} />,  text: "Data is automatically deleted after verification" },
];

export default function FaceVerification() {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  const [cameraActive, setCameraActive] = useState(false);
  const [captured, setCaptured] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const startCamera = useCallback(async () => {
    try {
      setError("");
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: 640, height: 480 },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setCameraActive(true);
      setCaptured(null);
    } catch {
      setError("Camera access denied. Please allow camera permissions and try again.");
    }
  }, []);

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    setCameraActive(false);
  }, []);

  const capturePhoto = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return;
    const canvas = canvasRef.current;
    canvas.width  = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    canvas.getContext("2d").drawImage(videoRef.current, 0, 0);
    setCaptured(canvas.toDataURL("image/jpeg"));
    stopCamera();
  }, [stopCamera]);

  const retake = () => {
    setCaptured(null);
    startCamera();
  };

  const handleSubmit = () => {
    if (!captured) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/voting");
    }, 1500);
  };

  return (
    <div className="fv-page">
        <div className="fv-container">
            {/* Breadcrumb */}
            <div className="fv-breadcrumb">
                {steps.map((s, i) => (
                <span key={i} className="fv-crumb-item">
                    {s.done && <CheckCircle size={14} className="crumb-done" />}
                    {s.active && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#5B6CF9" strokeWidth="2.5">
                        <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/>
                        <circle cx="12" cy="13" r="4"/>
                    </svg>
                    )}
                    <span className={s.active ? "crumb-active" : s.done ? "crumb-done-text" : "crumb-pending"}>
                    {s.label}
                    </span>
                    {i < steps.length - 1 && <span className="crumb-arrow">›</span>}
                </span>
                ))}
            </div>

            {/* Page title */}
            <div className="fv-title-wrap">
                <h1>Face Verification</h1>
                <p>Please position your face within the frame for biometric verification</p>
            </div>

            {/* Main layout */}
            <div className="fv-layout">
                {/* Left: Camera */}
                <div className="fv-camera-col">
                <div className="fv-camera-card">
                    {/* Viewfinder */}
                    <div className="fv-viewfinder">
                    {/* Status bar */}
                    <div className="fv-status-bar">
                        {cameraActive && (
                        <span className="fv-live-dot"><span className="dot-pulse" /> Camera Active</span>
                        )}
                        <button className="fv-settings-btn"><Settings size={16} color="white" /></button>
                    </div>

                    {/* Video / captured / idle */}
                    {captured ? (
                        <img src={captured} alt="captured" className="fv-captured-img" />
                    ) : (
                        <>
                        <video ref={videoRef} className="fv-video" autoPlay muted playsInline />
                        {!cameraActive && (
                            <div className="fv-idle-overlay">
                            <div className="fv-idle-avatar">
                                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2">
                                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                                <circle cx="12" cy="7" r="4"/>
                                </svg>
                            </div>
                            </div>
                        )}
                        </>
                    )}

                    {/* Corner guides */}
                    {!captured && (
                        <div className="fv-guides">
                        <span className="guide tl" /><span className="guide tr" />
                        <span className="guide bl" /><span className="guide br" />
                        </div>
                    )}

                    {/* Hint */}
                    {cameraActive && !captured && (
                        <div className="fv-hint">
                        <AlertCircle size={14} /> Position your face in the frame
                        </div>
                    )}
                    </div>

                    {/* Controls */}
                    <div className="fv-controls">
                    {!captured ? (
                        <>
                        <button
                            className="fv-capture-btn"
                            onClick={cameraActive ? capturePhoto : startCamera}
                        >
                            <Camera size={20} />
                            {cameraActive ? "Capture Photo" : "Start Camera"}
                        </button>
                        {cameraActive && (
                            <button className="fv-retake-btn" onClick={stopCamera}>
                            <RefreshCw size={16} />
                            </button>
                        )}
                        </>
                    ) : (
                        <>
                        <button className="fv-capture-btn" onClick={handleSubmit} disabled={loading}>
                            {loading ? <span className="btn-spinner" /> : <CheckCircle size={20} />}
                            {loading ? "Verifying..." : "Submit & Continue"}
                        </button>
                        <button className="fv-retake-btn" onClick={retake}>
                            <RefreshCw size={16} />
                        </button>
                        </>
                    )}
                    </div>

                    {error && <p className="fv-error">{error}</p>}
                    <p className="fv-encrypt-note"><Lock size={12} /> Your image is encrypted and stored securely</p>
                </div>
                <canvas ref={canvasRef} style={{ display: "none" }} />
                </div>

                {/* Right: Sidebar */}
                <div className="fv-sidebar">
                {/* Instructions */}
                <div className="fv-sidebar-card">
                    <div className="fv-sidebar-header blue">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                        <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/>
                        <line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/>
                        <line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
                    </svg>
                    <strong>Instructions</strong>
                    </div>
                    <div className="fv-instructions">
                    {instructions.map((ins) => (
                        <div className="fv-instruction-item" key={ins.num}>
                        <span className="fv-ins-num">{ins.num}</span>
                        <div>
                            <p className="fv-ins-title">{ins.title}</p>
                            <p className="fv-ins-desc">{ins.desc}</p>
                        </div>
                        </div>
                    ))}
                    </div>
                </div>

                {/* Pro Tips */}
                <div className="fv-sidebar-card">
                    <div className="fv-sidebar-header yellow">
                    <Lightbulb size={18} color="white" />
                    <strong>Pro Tips</strong>
                    </div>
                    <ul className="fv-tips">
                    {proTips.map((tip, i) => (
                        <li key={i}><CheckCircle size={13} className="tip-check" /> {tip}</li>
                    ))}
                    </ul>
                </div>

                {/* Privacy & Security */}
                <div className="fv-sidebar-card">
                    <div className="fv-sidebar-header green">
                    <Shield size={18} color="white" />
                    <strong>Privacy & Security</strong>
                    </div>
                    <ul className="fv-privacy">
                    {privacyPoints.map((p, i) => (
                        <li key={i}><span className="privacy-icon">{p.icon}</span>{p.text}</li>
                    ))}
                    </ul>
                </div>

                {/* Need Help */}
                <div className="fv-help-card">
                    <div className="fv-help-header">
                    <div className="fv-help-icon"><AlertCircle size={16} color="white" /></div>
                    <strong>Need Help?</strong>
                    </div>
                    <p>Having trouble with verification? Our support team is here to assist you.</p>
                    <button className="fv-support-btn">
                    <HeadsetIcon size={14} /> Contact Support
                    </button>
                </div>
                </div>
            </div>
        </div>
    </div>
  );
}