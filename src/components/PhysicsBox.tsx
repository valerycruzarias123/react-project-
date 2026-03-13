import { useEffect, useRef } from 'react';
import Matter from 'matter-js';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function PhysicsBox() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<Matter.Engine | null>(null);
  const boxRef = useRef<Matter.Body | null>(null);

  useEffect(() => {
    if (!sceneRef.current) return;

    // module aliases
    const Engine = Matter.Engine,
          Render = Matter.Render,
          Runner = Matter.Runner,
          Bodies = Matter.Bodies,
          Composite = Matter.Composite;

    // create an engine
    const engine = Engine.create();
    engineRef.current = engine;

    // create a renderer
    const render = Render.create({
      element: sceneRef.current,
      engine: engine,
      options: {
        width: 400,
        height: 400,
        wireframes: false,
        background: 'transparent',
        pixelRatio: window.devicePixelRatio
      }
    });

    sceneRef.current.style.background = 'rgba(0,0,0,0.2)';

    // create bodies
    const box = Bodies.rectangle(200, 100, 60, 60, {
      render: {
        fillStyle: 'var(--primary)',
        strokeStyle: '#fff',
        lineWidth: 2
      },
      restitution: 0.6,
      friction: 0.1
    });
    boxRef.current = box;

    const ground = Bodies.rectangle(200, 380, 400, 40, { 
      isStatic: true,
      render: { fillStyle: 'rgba(255,255,255,0.1)' }
    });
    
    // Add walls so it doesn't fall off easily
    const leftWall = Bodies.rectangle(0, 200, 20, 400, { isStatic: true, render: { visible: false } });
    const rightWall = Bodies.rectangle(400, 200, 20, 400, { isStatic: true, render: { visible: false } });

    // add all of the bodies to the world
    Composite.add(engine.world, [box, ground, leftWall, rightWall]);

    // run the renderer
    Render.run(render);

    // create runner
    const runner = Runner.create();
    Runner.run(runner, engine);

    // cleanup
    return () => {
      Render.stop(render);
      Runner.stop(runner);
      Composite.clear(engine.world, false);
      Engine.clear(engine);
      render.canvas.remove();
      render.canvas = null as any;
      render.context = null as any;
      render.textures = {};
    };
  }, []);

  const handleApplyForce = (direction: 'left' | 'right') => {
    const box = boxRef.current;
    if (box) {
      const forceLocation = box.position;
      const forceMagnitude = 0.05;
      // Add a slight upward jump along with horizontal push
      const force = { 
        x: direction === 'left' ? -forceMagnitude : forceMagnitude, 
        y: -0.02 
      };
      Matter.Body.applyForce(box, forceLocation, force);
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '480px' }}>
      <h2 style={{ marginBottom: '1rem', fontSize: '1.8rem', fontWeight: 600 }}>Caja Física</h2>
      <div 
        ref={sceneRef} 
        style={{ 
          width: '400px', 
          height: '400px', 
          borderRadius: '10px', 
          overflow: 'hidden', 
          boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
          marginBottom: '1.5rem',
          border: '1px solid var(--glass-border)'
        }} 
      />
      <div style={{ display: 'flex', gap: '1rem', width: '100%' }}>
        <button 
          className="btn-primary" 
          onClick={() => handleApplyForce('left')}
          style={{ flex: 1, background: 'rgba(255,255,255,0.1)', border: '1px solid var(--glass-border)' }}
        >
          <ArrowLeft size={20} />
          Izq
        </button>
        <button 
          className="btn-primary" 
          onClick={() => handleApplyForce('right')}
          style={{ flex: 1, background: 'rgba(255,255,255,0.1)', border: '1px solid var(--glass-border)' }}
        >
          Der
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
