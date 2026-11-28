ALTER TABLE users ADD COLUMN owner INTEGER DEFAULT 0;
INSERT OR IGNORE INTO roles (key,name,perms,sort) VALUES ('majitel','Majiteľ','["cp.view", "cp.create", "cp.edit", "cp.status", "zk.view", "zk.create", "zk.edit", "zk.phase", "zk.done", "log.write", "calc.view", "calc.edit", "files.view", "files.upload", "tpl.edit", "del", "news.write", "kh.edit"]',0);
