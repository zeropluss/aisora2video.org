export interface Prompt {
  id: string
  slug: string
  version: string
  updatedAt: string
  
  category: {
    primary: string
    secondary: string
    tags: string[]
  }
  
  title: {
    en: string
    zh: string
  }
  
  description: {
    en: string
    zh: string
  }
  
  structure: {
    subject: string
    action: string
    environment: string
    camera: string
    lighting: string
    style: string
    technical: string
    constraints: string
  }
  
  prompt: {
    full: string
  }
  
  testData: {
    soraVersion: string
    testDate: string
    testCount: number
    successCount: number
    successRate: number
    avgGenerationTime: number
    failures: Array<{
      issue: string
      count: number
      solution: string
    }>
  }
  
  parameters: {
    optimal: {
      resolution: string
      duration: string
      style: string
    }
    tested: {
      resolutions: string[]
      durations: string[]
    }
  }
  
  media: {
    thumbnail: string
    videos: string[]
  }
  
  tips: {
    en: string[]
    zh: string[]
  }
  
  isPremium: boolean
}

export interface Category {
  id: string
  name: {
    en: string
    zh: string
  }
  description: {
    en: string
    zh: string
  }
  icon: string
  promptCount: number
  subcategories: Array<{
    id: string
    name: {
      en: string
      zh: string
    }
  }>
}
