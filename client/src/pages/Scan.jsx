import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../components/AppLayout.jsx';
import Icon from '../components/Icon.jsx';
import { api } from '../api.js';

// Scan screen. The user can send a photo from the camera, a photo from the gallery or a typed
// description. All three go to POST /api/scans, which asks Gemini and saves the answer.
// The camera needs HTTPS or localhost.
export default function Scan() {
  const navigate = useNavigate();
  const video = useRef(null);
  const galleryInput = useRef(null);
  const typeDialog = useRef(null);
  const [message, setMessage] = useState('Opening the camera…');
  const [cameraIsOn, setCameraIsOn] = useState(false);
  const [looking, setLooking] = useState(false);
  const [text, setText] = useState('');

  // Turn the back camera on when the screen opens, and off when the user leaves it.
  useEffect(function () {
    let stream = null;

    async function startCamera() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setMessage('No camera here. Use Gallery.');
        return;
      }
      try {
        // "environment" asks for the back camera on a phone.
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
        video.current.srcObject = stream;
        setMessage('');
        setCameraIsOn(true);
      } catch (error) {
        setMessage('Camera blocked. Use Gallery.');
      }
    }

    startCamera();

    return function () {
      if (stream) {
        for (const track of stream.getTracks()) {
          track.stop();
        }
      }
    };
  }, []);

  async function sendToServer(body) {
    setMessage('Looking at it…');
    setLooking(true);
    try {
      const scan = await api('/scans', 'POST', body);
      navigate('/result/' + scan._id);
    } catch (error) {
      setMessage(error.message);
      setLooking(false);
      if (cameraIsOn) {
        video.current.play();
      }
    }
  }

  // Draws the picture on a canvas no bigger than 1024px, which is enough for
  // Gemini and much lighter to upload than a full phone photo.
  function sendPicture(source, width, height) {
    const scale = Math.min(1, 1024 / Math.max(width, height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    canvas.getContext('2d').drawImage(source, 0, 0, canvas.width, canvas.height);

    // toDataURL gives "data:image/jpeg;base64,AAAA...". The server only needs what comes after the comma.
    const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
    sendToServer({ image: dataUrl.split(',')[1] });
  }

  function handleShutter() {
    if (looking) {
      return;
    }
    if (cameraIsOn) {
      video.current.pause();
      sendPicture(video.current, video.current.videoWidth, video.current.videoHeight);
    } else {
      galleryInput.current.click();
    }
  }

  function handleGallery(event) {
    const file = event.target.files[0];
    if (!file) {
      return;
    }
    const picture = new Image();
    picture.onload = function () {
      sendPicture(picture, picture.naturalWidth, picture.naturalHeight);
    };
    picture.src = URL.createObjectURL(file);
    event.target.value = '';
  }

  function handleTypeSubmit(event) {
    event.preventDefault();
    typeDialog.current.close();
    sendToServer({ text: text });
  }

  let viewfinderClass = 'w-viewfinder';
  if (looking) {
    viewfinderClass = 'w-viewfinder is-looking';
  }

  return (
    <AppLayout onShutter={handleShutter}>
      <h1 className="w-sr">Scan</h1>
      <div className="row g-4 g-lg-4 align-items-center">

        <div className="col-12 col-lg-6">
          <div className={viewfinderClass}>
            <video ref={video} autoPlay playsInline muted hidden={!cameraIsOn}></video>
            <span className="w-bracket w-bracket--tl"></span>
            <span className="w-bracket w-bracket--tr"></span>
            <span className="w-bracket w-bracket--bl"></span>
            <span className="w-bracket w-bracket--br"></span>
            <p aria-live="polite">{message}</p>
          </div>
        </div>

        <div className="col-12 col-lg-6">
          <div className="w-stack w-stack--auto">
            <div className="w-btn-row">
              <label className="w-btn w-btn--small" htmlFor="gallery-input"><Icon name="image" />Gallery</label>
              <input type="file" id="gallery-input" accept="image/*" hidden ref={galleryInput} onChange={handleGallery} />
              <button className="w-btn w-btn--small" type="button" onClick={function () { typeDialog.current.showModal(); }}>
                <Icon name="type" />Type it
              </button>
            </div>
            <ol className="w-steps" aria-label="How it works">
              <li><Icon name="camera" large />Take a photo</li>
              <li><Icon name="scan" large />We check it</li>
              <li><Icon name="pin" large />We show you where</li>
            </ol>
            <div className="w-note"><Icon name="info" /><p>We never keep your pictures.</p></div>
          </div>
        </div>

      </div>

      {/* Text fallback, kept to the essentials: one question, one field, one action. */}
      <dialog className="w-modal w-sheet" ref={typeDialog} aria-labelledby="type-it-title">
        <form onSubmit={handleTypeSubmit}>
          <div className="w-sheet__head">
            <h2 id="type-it-title">What are you throwing away?</h2>
            <button className="w-sheet__close" type="button" aria-label="Close" onClick={function () { typeDialog.current.close(); }}>
              <Icon name="close" />
            </button>
          </div>
          <label className="w-sr" htmlFor="type-it-text">Describe the item</label>
          <textarea className="w-textarea" id="type-it-text" rows="3" maxLength="200" required
            placeholder="A plastic bottle with its cap on"
            value={text} onChange={function (e) { setText(e.target.value); }}></textarea>
          <p className="w-sheet__note">We never keep what you write.</p>
          <button className="w-btn w-btn--block" type="submit">Check it</button>
        </form>
      </dialog>
    </AppLayout>
  );
}
