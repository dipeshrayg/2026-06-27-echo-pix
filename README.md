# Echo Pix - Real-time Audio Pixel Art

Echo Pix is an interactive web application that generates dynamic pixel art in real-time, driven by your audio input. The application uses the Web Audio API and a canvas-based rendering engine to create ever-changing pixel art patterns that respond to the music or sounds in your environment. With its neon cyberpunk aesthetic, Echo Pix creates a visually stunning and captivating art experience.

## Features

- **Real-time Audio Visualization**: Leverages the Web Audio API to analyze live audio input and generate corresponding pixel art effects.
- **Dynamic Color Palettes**: Customize the color scheme of the pixel art using an intuitive slider.
- **Pattern Reset**: Generate a new randomized pixel art pattern with the press of a button.
- **Smooth Animations**: The application updates dynamically, reflecting changes in audio input and user interactions immediately.

## How It Works

1. **Audio Analysis**: The Web Audio API is used to capture audio input from your device's microphone and analyze the frequency data using an AnalyserNode.
2. **Pixel Art Generation**: The analyzed frequency data modifies a randomized pixel pattern, which is drawn on an HTML5 canvas element.
3. **Interactive Controls**: The user can adjust the color palette of the pixel art using a slider or reset the pattern with a single button click.

## How to Run

1. **Clone or Download the Repository**
   ```sh
   git clone <repository-url>
   cd echo-pix
   ```

2. **Open the Application**
   Simply open `index.html` in any modern web browser that supports the Web Audio API (Google Chrome or Firefox is recommended).

3. **Grant Microphone Access**
   Upon loading, the browser will prompt you for microphone access. Grant permission to enable real-time audio analysis.

4. **Interact with the Controls**
   - Use the **Color Palette Slider** to switch between five unique color schemes that define the pixel art's aesthetic.
   - Click the **Reset Pattern Button** to reset the pixel art pattern to a randomized state.

## Controls

- **Color Palette Slider**:
  - Located under the label `Color Palette`.
  - Adjust the slider to choose one of five neon-inspired color palettes.
  - The current selected palette number is displayed beside the slider.

- **Reset Pattern Button**:
  - Clicking this button randomizes the pixel pattern on the canvas.

- **Microphone Input Status**:
  - Displays the current status of the microphone input. "Waiting for input..." will change once the audio input is detected.

## What It Demonstrates

Echo Pix showcases how to combine the Web Audio API and Canvas API to create real-time, audio-reactive visualizations. The project emphasizes the following concepts:

1. **Audio Analysis with the Web Audio API**: Capturing live audio input and analyzing frequency data using an `AnalyserNode`.
2. **Dynamic Canvas Drawing**: Leveraging the HTML5 Canvas API to create visually rich and dynamic pixel art.
3. **User Interaction**: Enhancing the user experience with responsive controls for customization and interactivity.
4. **Dynamic Animations**: Creating real-time visual feedback that reacts to external audio input.
5. **Cyberpunk Aesthetic**: Employing neon-based color palettes and futuristic design principles to create an engaging visual appearance.

## Browser Compatibility

This application is designed for modern browsers that support the Web Audio API and HTML5 Canvas. For the best experience, use the latest version of [Google Chrome](https://www.google.com/chrome/) or [Mozilla Firefox](https://www.mozilla.org/en-US/firefox/new/).

## Known Issues

- Microphone access may not work properly in older browsers or without HTTPS.
- Audio input must be enabled for the application to function correctly.

## Screenshot
![Echo Pix Screenshot](https://via.placeholder.com/800x400/000000/00ffcc?text=Echo+Pix+Screenshot)

## License
This project is licensed under the MIT License. See the LICENSE file for details.

## Acknowledgments
We would like to thank the following projects and communities for their inspiration and tools:
- [Web Audio API Documentation](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- [Canvas API Documentation](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- Cyberpunk aesthetic inspiration from various online sources and artists.

Enjoy creating your own audio-driven pixel art with Echo Pix!