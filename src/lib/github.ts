import axios from "axios"

const BASE = "https://api.github.com"

const gh = axios.create({
  baseURL: BASE,
  headers: {
    Accept: "application/vnd.github.v3+json",
    ...(process.env.GITHUB_TOKEN && {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
    }),
  },
})

export async function getUser(username: string) {
  const { data } = await gh.get(`/users/${username}`)
  return data
}

export async function getRepos(username: string) {
  const { data } = await gh.get(`/users/${username}/repos`, {
    params: { per_page: 100, sort: "updated" },
  })
  return data
}

export async function getContributions(username: string) {
  const { data } = await gh.get(`/users/${username}/events/public`, {
    params: { per_page: 100 },
  })
  return data
}

export async function getLanguages(repoFullName: string) {
  const { data } = await gh.get(`/repos/${repoFullName}/languages`)
  return data
}

export type GitHubUser = {
  login: string
  name: string
  avatar_url: string
  bio: string
  public_repos: number
  followers: number
  following: number
  created_at: string
  html_url: string
  location: string
  company: string
  blog: string
  twitter_username: string
}

export type GitHubRepo = {
  id: number
  name: string
  full_name: string
  description: string
  html_url: string
  stargazers_count: number
  forks_count: number
  language: string
  updated_at: string
  topics: string[]
  fork: boolean
  size: number
}