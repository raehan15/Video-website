# Scroll-Based Video Website

This website demonstrates scroll-controlled video playback, similar to Apple's website effects.

## Features

- **Scroll-synced video playback**: Video plays based on scroll position
- **Smooth performance**: Optimized JavaScript with requestAnimationFrame
- **Responsive design**: Works on all devices and screen sizes
- **Progress indicator**: Shows video playback progress
- **Keyboard controls**: Arrow keys, Home, and End for navigation

## How to Use

1. Place your MP4 video file in this folder and name it `video.mp4`
2. Open `index.html` in a web browser
3. Scroll down to control video playback

## Video Requirements

For the best experience, your video should be:

- **Format**: MP4 (H.264 codec recommended)
- **Frame rate**: 60 fps for smooth playback
- **Duration**: 10-30 seconds works well
- **Resolution**: 1920x1080 or higher
- **File size**: Keep under 50MB for web performance

## Video Recommendations

The effect works best with videos that have:

- Clear visual progression/transformation
- Good contrast and visibility
- Smooth motion between frames
- Content that looks good when played slowly

## Customization

You can customize the experience by modifying:

### `styles.css`

- Video container size and position
- Scroll spacer height (currently 3000px)
- Visual styling and colors

### `script.js`

- Scroll sensitivity
- Video timing calculations
- Progress indicator behavior

### `index.html`

- Content sections
- Video source path
- Page structure

## Browser Compatibility

This website works on:

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

## Performance Tips

- Use a video hosting service (like Vimeo or YouTube) for larger files
- Optimize video file size with tools like HandBrake
- Test on mobile devices for touch scrolling
- Consider using video poster images for faster loading

## Troubleshooting

**Video not loading?**

- Check that `video.mp4` exists in the same folder
- Verify the video file is not corrupted
- Check browser console for error messages

**Choppy playback?**

- Reduce video file size
- Lower video resolution or frame rate
- Check if hardware acceleration is enabled in your browser

**Scroll not smooth?**

- The script uses requestAnimationFrame for optimal performance
- Check if other scripts are interfering
- Test on different devices/browsers
