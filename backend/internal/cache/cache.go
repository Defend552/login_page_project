package cache

import (
	"sync"
	"time"
)

type CacheItem struct {
	Value      interface{}
	Expiration int64
	ActionType CacheActionTypesEnum
}

type Cache struct {
	items map[string]CacheItem
	mu    sync.RWMutex
	ttl   time.Duration
}

func NewCache(defaultTTL time.Duration) *Cache {
	cache := &Cache{
		items: make(map[string]CacheItem),
		ttl:   defaultTTL,
	}

	go cache.Cleanup()

	return cache
}

func (c *Cache) Set(key string, value interface{}, actionType CacheActionTypesEnum) {
	c.mu.Lock()
	defer c.mu.Unlock()

	expiration := time.Now().Add(c.ttl).Unix()

	c.items[key] = CacheItem{
		Value:      value,
		Expiration: expiration,
		ActionType: actionType,
	}
}

func (c *Cache) Get(key string) (interface{}, bool) {
	c.mu.RLock()
	defer c.mu.RUnlock()

	item, found := c.items[key]
	if !found || time.Now().Unix() > item.Expiration {
		return nil, false
	}
	return item.Value, true
}

func (c *Cache) Cleanup() {
	for {
		time.Sleep(time.Minute)
		c.mu.Lock()
		for key, item := range c.items {
			if time.Now().Unix() > item.Expiration {
				delete(c.items, key)
			}
		}
		c.mu.Unlock()
	}
}

func (c *Cache) ListItems() map[string]CacheItem {
	c.mu.RLock()
	defer c.mu.RUnlock()

	currentItems := make(map[string]CacheItem)
	now := time.Now().Unix()

	for key, item := range c.items {
		if now <= item.Expiration {
			currentItems[key] = item
		}
	}

	return currentItems
}
