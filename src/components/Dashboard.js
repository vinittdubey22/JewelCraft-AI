import React, { useState } from "react";
import { Button, Input, message, Row, Col, Form, Spin } from "antd";
import "./Dashboard.scss";
import logoImg from '../logo.svg';
import backgroundImg from '../components/gold.jfif'; // Adjust path if necessary

export default function Dashboard() {
  const [imageURL, setImageURL] = useState(undefined);
  const [loading, setLoading] = useState(false);

  const callAPI = (values) => {
    let apiKey = "4d212e99147e069eb5741e1fd1b96605853bfb23a316e18a890c1113df2ea060f3b03802bc69fc56a50eac7f99b08a44";

    const formData = new FormData();

    for (const name in values) {
      formData.append(name, values[name]);
    }

    setLoading(true);
    fetch("https://clipdrop-api.co/text-to-image/v1", {
      method: "post",
      body: formData,
      headers: {
        "x-api-key": apiKey,
      },
    })
      .then(async (response) => {
        const imageData = await response.blob();
        setImageURL(URL.createObjectURL(imageData));
        setLoading(false);
      })
      .catch((error) => {
        setLoading(false);
        message.error(error);
      });
  };

  return (
    <Spin spinning={loading}>
      <div
        className="flex flex-col items-center justify-center min-h-screen bggb"
        style={{ 
          //
          backgroundImage: ``,
          backgroundSize: 'cover', 
          backgroundPosition: 'center', 
          backgroundAttachment: 'fixed',
          // Ensure the background image covers the full screen
          backgroundRepeat: 'no-repeat' 
        }}
      >
        <div
          className="bg-card p-8 rounded-2xl shadow-lg w-full max-w-md animate-fade-in"
          style={{ backgroundColor: '#F9EEE7', opacity: 1 }} // Ensure background color is opaque
        >
          <img className="main-logo" src={logoImg} alt="Logo" />
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-card-foreground font-serif "
             style={{ color: 'black' }} >
              Unleash Your Creativity with AI-Powered Jewelry Design
            </h2>
            <Button
              style={{ marginBottom: "55px" }}
              variant="ghost"
              size="icon"
            >
              <SettingsIcon className="w-6 h-6" />
            </Button>
          </div>
          <p className="text-card-foreground mb-8 text-lg font-medium animate-fade-in-up"
          style={{ color: 'black' }}>
            Effortlessly craft stunning jewelry pieces with our AI-driven design tool. Enter a prompt and let the magic happen.
          </p>
          <Form
            className="flex items-center mb-8 animate-fade-in-up"
            onFinish={callAPI}
          >
            <Form.Item name="prompt" rules={[{ required: true }]}>
              <Input
                style={{ marginRight: "30px", border: "2px solid black" }}
                type="text"
                placeholder="Describe your dream jewelry item..."
              />
            </Form.Item>
            <Form.Item>
              <Button
                className="px-6 py-2 text-lg font-semibold animate-fade-in-right"
                style={{ backgroundColor: "black", color: "white", marginLeft: '10px' }}
                htmlType="submit"
              >
                Generate
              </Button>
            </Form.Item>
          </Form>
          {imageURL && (
            <Row>
              <Col md={24} sm={24}>
                <img
                  src={imageURL}
                  alt="Generated Jewelry Image"
                  style={{ maxWidth: "100%" }}
                />
              </Col>
            </Row>
          )}
          <div className="flex justify-end mt-6 animate-fade-in-up">
            <Button
              className="save-btn"
              style={{
                width: "1000px",
                marginTop: "0",
                backgroundColor: "#369bdf",
                color: "#F9EEE7",
                border: "2px solid black",
              }}
              onClick={() => alert("Saved Successfully")}
            >
              Save
            </Button>
          </div>
        </div>
      </div>
    </Spin>
  );
}

function SettingsIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}
