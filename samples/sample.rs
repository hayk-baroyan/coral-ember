use std::collections::HashMap;
use std::fmt;

/// Maximum heat an ember can hold.
const MAX_HEAT: f32 = 1.0;
static GREETING: &str = "hello";

#[derive(Debug, Clone, PartialEq)]
pub enum Level {
    Debug,
    Info { code: u16 },
    Error(String),
}

pub trait Glow {
    fn glow(&self) -> f32;
}

#[derive(Debug)]
pub struct Ember<'a, T: Glow> {
    pub id: u32,
    name: &'a str,
    payload: T,
}

impl<'a, T: Glow> Ember<'a, T> {
    pub fn new(id: u32, name: &'a str, payload: T) -> Self {
        Self { id, name, payload }
    }

    pub fn is_hot(&self) -> bool {
        self.payload.glow() > MAX_HEAT * 0.8
    }
}

impl<T: Glow> fmt::Display for Ember<'_, T> {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "{}#{} ({:.2})\n", self.name, self.id, self.payload.glow())
    }
}

struct Spark(f32);

impl Glow for Spark {
    fn glow(&self) -> f32 {
        self.0
    }
}

fn parse_level(raw: &str) -> Result<Level, String> {
    let level = match raw {
        "debug" => Level::Debug,
        "info" => Level::Info { code: 0x20 },
        other => return Err(format!("unknown level: {other}")),
    };
    Ok(level)
}

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let mut hearth: HashMap<u32, Ember<Spark>> = HashMap::new();
    'outer: for i in 0..10u32 {
        let ember = Ember::new(i, GREETING, Spark(i as f32 / 10.0));
        if ember.is_hot() {
            break 'outer;
        }
        hearth.insert(i, ember);
    }
    let level = parse_level("info")?;
    println!("{} embers, level = {:?}, ok = {}", hearth.len(), level, true);
    Ok(())
}
