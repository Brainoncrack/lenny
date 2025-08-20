// ImgBB API configuration
const IMGBB_API_KEY = process.env.NEXT_PUBLIC_IMGBB_API_KEY || "your_imgbb_api_key"
const IMGBB_API_URL = "https://api.imgbb.com/1/upload"

export interface ImgBBResponse {
  success: boolean
  data?: {
    url: string
    display_url: string
    delete_url: string
  }
  error?: {
    message: string
  }
}

export const uploadImageToImgBB = async (file: File): Promise<string | null> => {
  try {
    console.log("[v0] Starting image upload to ImgBB")

    const formData = new FormData()
    formData.append("key", IMGBB_API_KEY)
    formData.append("image", file)
    formData.append("expiration", "15552000") // 6 months expiration

    const response = await fetch(IMGBB_API_URL, {
      method: "POST",
      body: formData,
    })

    const result: ImgBBResponse = await response.json()

    console.log("[v0] ImgBB response:", result)

    if (result.success && result.data) {
      return result.data.url
    } else {
      console.error("[v0] ImgBB upload failed:", result.error?.message)
      return null
    }
  } catch (error) {
    console.error("[v0] ImgBB upload error:", error)
    return null
  }
}

export const validateImageFile = (file: File): { valid: boolean; error?: string } => {
  const maxSize = 32 * 1024 * 1024 // 32MB limit for ImgBB
  const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"]

  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: "Please upload a valid image file (JPEG, PNG, GIF, or WebP)",
    }
  }

  if (file.size > maxSize) {
    return {
      valid: false,
      error: "Image size must be less than 32MB",
    }
  }

  return { valid: true }
}
