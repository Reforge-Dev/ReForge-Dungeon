# Dungeon design

The shared engine consumes game.json; entity types provide component defaults, scenes provide placements and instance overrides, rules provide behavior, and widgets provide interface state.

## State and progression

```mermaid
flowchart TD
 T[Title] --> S[Level selector]
 S --> E[Entrance]
 E --> H[Skeleton Hall]
 H --> G[Ghost Chamber]
 G --> W[Warden Sanctum]
 W --> V[Victory]
 H --> D[Defeat]
 G --> D
 W --> D
 E --> D
 D --> S
 D --> E
```

Three levels share this progression with individual scene layouts. Variables track level, health, sword, keys, seals, skeleton count, boss health, reward-spawn flags, pause and finished state.

## Behavior mapping

| Feature | Engine mechanisms |
|---|---|
| Navigation | mover, collider |
| Enemies | ai chase / patrol |
| Keys | collide, addVar, destroy, changeScene |
| Sword | key, tagNear, damage, timer, setProp |
| Lava | tick, tagNear, timer |
| Telegraphs | spawn, timerRunning, tagNear, destroy |
| Menus | click, openPanel, closePanel, setVar |
| Sound | playSound and generic host event listener |

## Validation
Use the vendored validateGame API plus existence checks for sprites and sound assets. Simulate progression and defeat/restart flows; manually check rendering, audio and browser deployment.

## Boundaries
Do not edit vendored engine code to implement a dungeon behavior. Record engine gaps separately. The pause and defeat flows use state guards and frozen actors because the current engine has no reversible terminal state or pause action.
