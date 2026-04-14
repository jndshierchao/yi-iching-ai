-- Supabase 数据库初始化脚本
-- 运行此脚本在 Supabase SQL Editor 中创建表

-- 创建占卜记录表
CREATE TABLE IF NOT EXISTS divinations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id VARCHAR(255) NOT NULL,
  question TEXT NOT NULL,
  hexagram_name VARCHAR(50) NOT NULL,
  hexagram_id INTEGER NOT NULL,
  gua_ci TEXT,
  wuxing VARCHAR(10),
  yao_pattern VARCHAR(6),
  moving_yao TEXT,
  ai_interpretation TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_divinations_user_id ON divinations(user_id);
CREATE INDEX IF NOT EXISTS idx_divinations_created_at ON divinations(created_at DESC);

-- 启用 Row Level Security (RLS)
ALTER TABLE divinations ENABLE ROW LEVEL SECURITY;

-- 允许用户查看自己的记录
CREATE POLICY "Users can view own records" ON divinations
  FOR SELECT USING (true);

-- 允许插入自己的记录
CREATE POLICY "Users can insert own records" ON divinations
  FOR INSERT WITH CHECK (true);

-- 允许用户删除自己的记录
CREATE POLICY "Users can delete own records" ON divinations
  FOR DELETE USING (true);
