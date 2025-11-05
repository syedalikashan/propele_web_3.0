# Deployment Guide for cPanel

This guide will help you deploy your Next.js static website to cPanel.

## Build Output

The static export has been generated in the `out` directory. This directory contains all the files needed to deploy your website.

## Steps to Deploy on cPanel

### Method 1: Using cPanel File Manager

1. **Access cPanel**
   - Log in to your cPanel account
   - Navigate to **File Manager**

2. **Navigate to public_html**
   - Go to your domain's `public_html` folder (or `www` folder, depending on your setup)
   - This is where your website files should be uploaded

3. **Clear existing files (if any)**
   - If you have existing files, you can either:
     - Delete them (backup first if needed)
     - Or create a backup folder and move them there

4. **Upload files**
   - Upload ALL contents from the `out` directory to `public_html`
   - You can either:
     - **Upload via ZIP**: Create a ZIP of the `out` folder contents, upload it to cPanel, then extract it
     - **Upload via FTP**: Use an FTP client like FileZilla to upload all files
     - **Upload via File Manager**: Upload files individually (not recommended for many files)

5. **Set proper permissions**
   - Ensure files have `644` permissions
   - Ensure folders have `755` permissions

6. **Verify deployment**
   - Visit your domain to see if the website loads correctly

### Method 2: Using FTP Client (Recommended)

1. **Get FTP credentials**
   - Find your FTP username, password, and host in cPanel
   - Usually: `ftp.yourdomain.com` or your server IP

2. **Connect via FTP**
   - Use FileZilla, Cyberduck, or any FTP client
   - Connect to your server

3. **Navigate to public_html**
   - Navigate to `/public_html` or `/www` directory

4. **Upload files**
   - Upload ALL contents from the `out` directory
   - Maintain the folder structure

5. **Verify**
   - Visit your domain to check if the website works

## Important Notes

- **All files must be uploaded**: Make sure to upload the entire `out` directory contents, including:
  - `index.html`
  - `_next` folder (contains JavaScript and CSS)
  - `images` folder
  - All other files and folders

- **Maintain folder structure**: The folder structure inside `out` must be preserved when uploading

- **No server-side code**: This is a static export, so it doesn't require Node.js or any server-side runtime

- **.htaccess file**: If you need URL rewriting or redirects, you may need to create a `.htaccess` file in `public_html`

## Troubleshooting

### If pages don't load:
1. Check that all files were uploaded correctly
2. Verify the `_next` folder is uploaded
3. Check browser console for 404 errors
4. Ensure proper file permissions

### If images don't show:
1. Verify the `images` folder was uploaded
2. Check image paths in the HTML files
3. Ensure images have proper permissions (644)

### If styles don't load:
1. Check that the `_next` folder contains CSS files
2. Verify file paths are correct
3. Clear browser cache

## Rebuilding for Updates

If you make changes to your website:

1. Make changes to your code
2. Run `npm run build` in the website directory
3. This will regenerate the `out` directory with updated files
4. Upload the new `out` directory contents to replace the old files on cPanel

## Support

For issues or questions, refer to the Next.js static export documentation or contact your hosting provider.

