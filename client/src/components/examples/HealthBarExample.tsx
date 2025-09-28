import { HealthBar } from '../HealthBar'

export default function HealthBarExample() {
  return (
    <div className="p-6 space-y-6 bg-background">
      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-medium mb-2">Full Health (100/100)</h3>
          <HealthBar current={100} max={100} />
        </div>
        
        <div>
          <h3 className="text-sm font-medium mb-2">Medium Health (65/100)</h3>
          <HealthBar current={65} max={100} />
        </div>
        
        <div>
          <h3 className="text-sm font-medium mb-2">Low Health (30/100)</h3>
          <HealthBar current={30} max={100} />
        </div>
        
        <div>
          <h3 className="text-sm font-medium mb-2">Critical Health (15/100)</h3>
          <HealthBar current={15} max={100} />
        </div>
        
        <div>
          <h3 className="text-sm font-medium mb-2">Knocked Out (0/100)</h3>
          <HealthBar current={0} max={100} />
        </div>
      </div>
    </div>
  )
}