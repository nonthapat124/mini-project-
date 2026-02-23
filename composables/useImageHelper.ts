export const useImageHelper = () => {
    const getOptimizedImage = (url: string | null | undefined): string => {
        if (!url) return ''

        // Google Drive - Convert view link to direct download link
        // Pattern: https://drive.google.com/file/d/FILE_ID/view?usp=sharing
        // Target: https://drive.google.com/uc?export=view&id=FILE_ID
        if (url.includes('drive.google.com') && url.includes('/file/d/')) {
            const matches = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/)
            if (matches && matches[1]) {
                return `https://lh3.googleusercontent.com/d/${matches[1]}`
            }
        }

        // Dropbox - Convert ?dl=0 to ?raw=1
        if (url.includes('dropbox.com') && url.includes('?dl=0')) {
            return url.replace('?dl=0', '?raw=1')
        }

        // Return original if no patterns match
        return url
    }

    return {
        getOptimizedImage
    }
}
