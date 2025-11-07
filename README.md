# KPH to MPH Converter

A sleek, interactive web application for converting kilometers per hour (KPH) to miles per hour (MPH) with a beautiful slider interface.

## 🚗 Features

- **Interactive Slider**: Smooth slider control ranging from 0 to 400 KPH
- **Real-time Conversion**: Instant conversion as you drag the slider
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Keyboard Support**: Use arrow keys to adjust values when slider is focused
- **Quick Presets**: One-click buttons for common speeds (50, 100, 120, 200 KPH)
- **Beautiful UI**: Modern gradient design with smooth animations
- **Accurate Conversion**: Uses the precise conversion factor (1 KPH = 0.621371 MPH)

## 🎯 Demo

The converter displays both KPH and MPH values simultaneously with:
- Clean, card-based layout
- Animated value updates
- Visual feedback on interactions
- Professional typography and spacing

## 🚀 Getting Started

### Prerequisites

No special requirements! This is a pure HTML, CSS, and JavaScript application that runs in any modern web browser.

### Installation

1. **Clone or download** this repository to your local machine
2. **Navigate** to the project directory
3. **Open** `index.html` in your web browser

That's it! No build process or dependencies required.

### Alternative Methods

#### Using a Local Server (Optional)

For the best experience, you can serve the files using a local web server:

```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (if you have live-server installed)
npx live-server

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## 📱 Usage

1. **Slide to Convert**: Drag the slider to set your desired KPH value
2. **Use Quick Presets**: Click preset buttons for common speeds
3. **Keyboard Navigation**: 
   - Arrow keys: Adjust value by 1
   - Home: Jump to 0 KPH
   - End: Jump to 400 KPH
4. **Read Results**: View both KPH and MPH values in the result cards

## 🔧 Customization

### Changing the Speed Range

To modify the maximum speed limit, edit the `max` attribute in `index.html`:

```html
<input type="range" id="kph-slider" max="500" ...>
```

And update the display in the HTML:

```html
<span>500</span>
```

### Adding More Presets

In `script.js`, modify the `presetSpeeds` array:

```javascript
const presetSpeeds = [
    { label: '30 KPH', value: 30 },
    { label: '60 KPH', value: 60 },
    { label: '90 KPH', value: 90 },
    // Add more presets here
];
```

### Styling Changes

All visual styling is contained in `styles.css`. The design uses:
- CSS Grid and Flexbox for layout
- CSS gradients for modern appearance
- CSS transitions for smooth animations
- Media queries for responsive design

## 📐 Technical Details

### Conversion Formula

```
MPH = KPH × 0.621371
```

This uses the standard conversion factor where:
- 1 kilometer = 0.621371 miles
- Therefore: 1 KPH = 0.621371 MPH

### Browser Compatibility

- ✅ Chrome (all versions)
- ✅ Firefox (all versions)
- ✅ Safari (all versions)
- ✅ Edge (all versions)
- ✅ Mobile browsers

### File Structure

```
kph_converter/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript functionality
├── README.md           # Documentation (this file)
└── LICENSE             # MIT license
```

## 🤝 Contributing

Contributions are welcome! Here are some ways you can help:

1. **Report bugs** by opening an issue
2. **Suggest features** for enhancement
3. **Submit pull requests** with improvements
4. **Improve documentation**

### Development Setup

1. Fork the repository
2. Make your changes
3. Test in multiple browsers
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**yeargin2022**

## 🙏 Acknowledgments

- Inspired by the need for quick, accurate speed conversions
- Built with modern web standards
- Designed for accessibility and user experience

## 📚 Additional Resources

- [Speed Conversion Calculator](https://www.rapidtables.com/convert/speed/kmh-to-mph.html)
- [Web Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)

---

**Happy Converting!** 🚗💨